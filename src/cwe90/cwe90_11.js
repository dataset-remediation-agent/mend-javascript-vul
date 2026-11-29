const ldap = require("ldapjs");

class LdapProcessorStaticState {
  static client = null;
  static cd = "";
  static username = "";

  static search() {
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

export const ldapInjectionClassStaticState = (req, res) => {
  LdapProcessorStaticState.client = ldap.createClient({
    url: "ldap://localhost",
  });
  LdapProcessorStaticState.cd = req.query.cd;
  LdapProcessorStaticState.username = req.query.username;

  LdapProcessorStaticState.search();
};
