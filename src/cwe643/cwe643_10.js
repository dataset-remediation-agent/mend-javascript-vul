const xpath = require("xpath");
const dom = require("xmldom").DOMParser;

class XPathProcessorStatic {
  static process(username) {
    const xml = `<root><users><user><login>admin</login><home_dir>/home/admin</home_dir></user></users></root>`;
    const root = new dom().parseFromString(xml);
    const xpathExpr = xpath.parse(
      "//users/user[login/text()=$username]/home_dir/text()"
    );
    return xpathExpr.select({ node: root, variables: { username: String(username ?? "") } });
  }
}

export const xpathControllerClassStatic = (req, res) => {
  const result = XPathProcessorStatic.process(req.query.username);
  return res.json({ data: result.toString() });
};
