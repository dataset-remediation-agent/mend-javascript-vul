const ldap = require("ldapjs");

export const ldapInjectionTernary = (req, res) => {
  const client = ldap.createClient({ url: "ldap://localhost" });

  const cd =
    req.query.use_default === "true"
      ? "ou=default,dc=example,dc=com"
      : req.query.cd;

  const username = req.query.username + "_user";

  client.search(cd, {
    filter: `(uid=${username})`,
    scope: "sub",
  });
};
