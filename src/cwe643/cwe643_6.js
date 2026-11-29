const xpath = require("xpath");
const dom = require("xmldom").DOMParser;

export const xpathControllerInplaceConcat = (req, res) => {
  const username = req.query.username;
  const xml = `<root><users><user><login>admin_1</login><home_dir>/home/admin</home_dir></user></users></root>`;
  const root = new dom().parseFromString(xml);
  const xpathExpr = xpath.parse(
    "//users/user[login/text()='" + username + "_1']/home_dir/text()"
  );
  const result = xpathExpr.select({ node: root });
  return res.json({ data: result.toString() });
};
