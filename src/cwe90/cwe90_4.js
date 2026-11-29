const ldap = require("ldapjs");
import ldapEscape from "ldap-escape";

export const ldapInjectionSubstring = (req, res) => {
  const client = ldap.createClient({ url: "ldap://localhost" });
  let username = req.query.username;

  username = username.substring(
    username.indexOf("_") + 1,
    username.lastIndexOf("_")
  );

  const allowedCDs = ["ou=users,dc=example,dc=com", "ou=admins,dc=example,dc=com"];
  const cd = req.query.cd;
  if (!allowedCDs.includes(cd)) {
    return res.status(400).send("Invalid search base.");
  }

  client.search(cd, {
    filter: ldapEscape.filter`(uid=${username})`,
    scope: "sub",
  });
};
