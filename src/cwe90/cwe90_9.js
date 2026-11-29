const ldap = require("ldapjs");

class LdapProcessorStateful {
  constructor(client, cd, username) {
    this.client = client;
    this.cd = cd;
    this.username = username;
  }

  search() {
    this.client.search(this.cd, {
      filter: `(uid=${this.username})`,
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
