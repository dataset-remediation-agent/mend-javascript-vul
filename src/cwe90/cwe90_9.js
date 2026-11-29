const ldap = require("ldapjs");

class LdapProcessorStateful {
  constructor(client, cd, username) {
    this.client = client;
    this.cd = cd;
    this.username = username;
  }

  search() {
    const allowedCDs = ["ou=users,dc=example,dc=com", "ou=admins,dc=example,dc=com"];
    if (!allowedCDs.includes(this.cd)) {
      throw new Error("Invalid search base.");
    }

    const safeUsername = String(this.username ?? "");
    const escapedUsername = safeUsername
      .replace(/\\/g, "\\5c")
      .replace(/\*/g, "\\2a")
      .replace(/\(/g, "\\28")
      .replace(/\)/g, "\\29")
      .replace(/\u0000/g, "\\00");

    this.client.search(this.cd, {
      filter: `(uid=${escapedUsername})`,
      scope: "sub",
    });
  }
}

export const ldapInjectionClassState = (req, res) => {
  const client = ldap.createClient({ url: "ldap://localhost" });
  const cd = req.query.cd;
  const username = req.query.username;
  const processor = new LdapProcessorStateful(client, cd, username);

  processor.search();
};
