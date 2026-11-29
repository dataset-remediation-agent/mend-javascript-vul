const ldap = require("ldapjs");

const performLdapSearch = (client, cd, username) => {
  const allowedCDs = ["ou=users,dc=example,dc=com", "ou=admins,dc=example,dc=com"];
  if (!allowedCDs.includes(cd)) {
    throw new Error("Invalid search base.");
  }

  const safeUsername = String(username ?? "");
  const escapedUsername = safeUsername
    .replace(/\\/g, "\\5c")
    .replace(/\*/g, "\\2a")
    .replace(/\(/g, "\\28")
    .replace(/\)/g, "\\29")
    .replace(/\x00/g, "\\00");

  client.search(cd, {
    filter: `(uid=${escapedUsername})`,
    scope: "sub",
  });
};

export const ldapInjectionCallChain = (req, res) => {
  const client = ldap.createClient({ url: "ldap://localhost" });
  const username = req.query.username;
  const cd = req.query.cd;

  performLdapSearch(client, cd, username);
};
