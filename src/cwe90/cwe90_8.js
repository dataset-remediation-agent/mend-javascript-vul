const ldap = require("ldapjs");

class LdapProcessor {
  search(client, cd, username) {
    client.search(cd, {
      filter: `(uid=${username})`,
      scope: "sub",
    });
  }
}

export const ldapInjectionClass = (req, res) => {
  const client = ldap.createClient({ url: "ldap://localhost" });
  const cd = req.query.cd;
  const username = req.query.username;
  const processor = new LdapProcessor();

  processor.search(client, cd, username);
};
