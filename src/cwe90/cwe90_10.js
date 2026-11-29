const ldap = require("ldapjs");

class LdapProcessorStatic {
  static search(client, cd, username) {
    client.search(cd, {
      filter: `(uid=${username})`,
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
