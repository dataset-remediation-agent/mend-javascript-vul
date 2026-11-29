const ldap = require("ldapjs");
import ldapEscape from "ldap-escape";

export const ldapInjectionBranching = (req, res) => {
  const client = ldap.createClient({ url: "ldap://localhost" });
  let cd;

  if (req.query.use_default === "true") {
    cd = "ou=default,dc=example,dc=com";
  } else {
    cd = req.query.cd;
  }

  const allowedCDs = ["ou=default,dc=example,dc=com", "ou=users,dc=example,dc=com", "ou=admins,dc=example,dc=com"];
  if (!allowedCDs.includes(cd)) {
    return res.status(400).send("Invalid search base.");
  }

  const username = String(req.query.username ?? "");

  client.search(cd, {
    filter: ldapEscape.filter(`(uid=${username})`),
    scope: "sub",
  });
};
