const xpath = require("xpath");
const dom = require("xmldom").DOMParser;

class XPathProcessor {
  process(username) {
    const xml = `<root><users><user><login>admin</login><home_dir>/home/admin</home_dir></user></users></root>`;
    const root = new dom().parseFromString(xml);
    const xpathExpr = xpath.parse(
      "//users/user[login/text()=$username]/home_dir/text()"
    );
    return xpathExpr.select({ node: root, variables: { username: String(username ?? "") } });
  }
}

export const xpathControllerClass = (req, res) => {
  const username = req.query.username;
  const processor = new XPathProcessor();
  const result = processor.process(username);
  return res.json({ data: result.toString() });
};
