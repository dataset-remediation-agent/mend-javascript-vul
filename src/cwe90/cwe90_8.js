const ldap = require("ldapjs");
const ldapEscape = require("ldap-escape");

class LdapProcessor {
  search(client, cd, username) {
    const allowedCDs = ["ou=users,dc=example,dc=com", "ou=admins,dc=example,dc=com"];
    if (!allowedCDs.includes(cd)) {
      throw new Error("Invalid search base.");
    }

    client.search(cd, {
      filter: ldapEscape.filter`(uid=${String(username ?? "")})`,
      scope: "sub",
    });
  }
}

export const ldapInjectionClass = (req, res) => {
  const client = ldap.createClient({ url: "ldap://localhost" });
  const cd = req.query.cd;
  const username = req.query.username;
  const processor = new LdapProcessor();

  try {
    processor.search(client, cd, username);
  } catch (err) {
    return res.status(400).send("Invalid search base.");
  }
};
