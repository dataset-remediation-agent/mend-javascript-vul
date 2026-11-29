const ldap = require("ldapjs");

export const ldapInjectionConcat = (req, res) => {
  const client = ldap.createClient({ url: "ldap://localhost" });
  const username = req.query.username + "_user";
  const cd = req.query.cd;

  client.search(cd, {
    filter: `(uid=${username})`,
    scope: "sub",
  });
};
