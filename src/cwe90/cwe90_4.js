const ldap = require("ldapjs");

export const ldapInjectionSubstring = (req, res) => {
  const client = ldap.createClient({ url: "ldap://localhost" });
  let username = req.query.username;

  username = username.substring(
    username.indexOf("_") + 1,
    username.lastIndexOf("_")
  );

  const cd = req.query.cd;

  client.search(cd, {
    filter: `(uid=${username})`,
    scope: "sub",
  });
};
