const ldap = require("ldapjs");

const performLdapSearch = (client, cd, username) => {
  client.search(cd, {
    filter: `(uid=${username})`,
    scope: "sub",
  });
};

export const ldapInjectionCallChain = (req, res) => {
  const client = ldap.createClient({ url: "ldap://localhost" });
  const username = req.query.username;
  const cd = req.query.cd;

  performLdapSearch(client, cd, username);
};
