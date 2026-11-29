const ldap = require("ldapjs");

class LdapProcessorStaticState {
  static client = null;
  static cd = "";
  static username = "";

  static search() {
    this.client.search(this.cd, {
      filter: `(uid=${this.username})`,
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
