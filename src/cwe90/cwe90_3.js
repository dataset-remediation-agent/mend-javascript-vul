const ldap = require("ldapjs");
const ldapEscape = require("ldap-escape");

export const ldapInjectionConcat = (req, res) => {
  const client = ldap.createClient({ url: "ldap://localhost" });
  const username = req.query.username + "_user";
  const cd = req.query.cd;

  const allowedCDs = ["ou=users,dc=example,dc=com", "ou=admins,dc=example,dc=com"];
  if (!allowedCDs.includes(cd)) {
    return res.status(400).send("Invalid search base.");
  }

  const escapedUsername = ldapEscape.filter`(uid=${username})`;

  client.search(cd, {
    filter: escapedUsername,
    scope: "sub",
  });
};
