const ldap = require("ldapjs");

export const ldapInjectionInplaceConcat = (req, res) => {
  const client = ldap.createClient({ url: "ldap://localhost" });

  client.search(req.query.cd, {
    filter: `(uid=${req.query.username + "_user"})`,
    scope: "sub",
  });
};
