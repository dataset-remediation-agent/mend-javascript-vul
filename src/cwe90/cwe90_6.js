const ldap = require("ldapjs");

export const ldapInjectionInplaceConcat = (req, res) => {
  const client = ldap.createClient({ url: "ldap://localhost" });

  const allowedCDs = ["ou=users,dc=example,dc=com", "ou=admins,dc=example,dc=com"];
  const cd = req.query.cd;
  if (!allowedCDs.includes(cd)) {
    return res.status(400).send("Invalid search base.");
  }

  const username = String(req.query.username ?? "");
  const escapedUsername = username
    .replace(/\\/g, "\\5c")
    .replace(/\*/g, "\\2a")
    .replace(/\(/g, "\\28")
    .replace(/\)/g, "\\29")
    .replace(/\u0000/g, "\\00");

  client.search(cd, {
    filter: `(uid=${escapedUsername}_user)`,
    scope: "sub",
  });
};
