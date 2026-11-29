const ldap = require("ldapjs");
import ldapEscape from "ldap-escape";

export const ldapInjectionTernary = (req, res) => {
  const client = ldap.createClient({ url: "ldap://localhost" });

  const cd =
    req.query.use_default === "true"
      ? "ou=default,dc=example,dc=com"
      : req.query.cd;

  const allowedCDs = ["ou=default,dc=example,dc=com", "ou=users,dc=example,dc=com"];
  if (!allowedCDs.includes(cd)) {
    return res.status(400).send("Invalid search base.");
  }

  const username = String(req.query.username ?? "") + "_user";
  const filter = ldapEscape.filter`(uid=${username})`;

  client.search(cd, {
    filter,
    scope: "sub",
  });
};
