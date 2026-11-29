const ldap = require("ldapjs");

export const ldapInjectionBranching = (req, res) => {
  const client = ldap.createClient({ url: "ldap://localhost" });
  let cd;

  if (req.query.use_default === "true") {
    cd = "ou=default,dc=example,dc=com";
  } else {
    cd = req.query.cd;
  }

  const username = req.query.username;

  client.search(cd, {
    filter: `(uid=${username})`,
    scope: "sub",
  });
};
