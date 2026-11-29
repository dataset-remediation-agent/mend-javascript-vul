const xpath = require("xpath");
const dom = require("xmldom").DOMParser;

const executeXPathQuery = (username) => {
  const xml = `<root><users><user><login>admin</login><home_dir>/home/admin</home_dir></user></users></root>`;
  const root = new dom().parseFromString(xml);
  const xpathExpr = xpath.parse(
    "//users/user[login/text()=$username]/home_dir/text()"
  );
  return xpathExpr.select({
    node: root,
    variables: { username: String(username ?? "") },
  });
};

export const xpathControllerCallChain = (req, res) => {
  const username = req.query.username;
  const result = executeXPathQuery(username);
  return res.json({ data: result.toString() });
};
