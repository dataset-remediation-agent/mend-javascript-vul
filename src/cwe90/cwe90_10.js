const ldap = require("ldapjs");

class LdapProcessorStatic {
  static search(client, cd, username) {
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
      .replace(/\u0000/g, "\\00");

    client.search(cd, {
      filter: `(uid=${escapedUsername})`,
      scope: "sub",
    });
  }
}

export const ldapInjectionClassStatic = (req, res) => {
  const client = ldap.createClient({ url: "ldap://localhost" });
  const cd = req.query.cd;
  const username = req.query.username;

  LdapProcessorStatic.search(client, cd, username);
};
