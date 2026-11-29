const xpath = require("xpath");
const dom = require("xmldom").DOMParser;

class XPathProcessorStaticState {
  static username = "";

  static process() {
    const xml = `<root><users><user><login>admin</login><home_dir>/home/admin</home_dir></user></users></root>`;
    const root = new dom().parseFromString(xml);
    const xpathExpr = xpath.parse(
      "//users/user[login/text()='" + this.username + "']/home_dir/text()"
    );
    return xpathExpr.select({ node: root });
  }
}

export const xpathControllerClassStaticState = (req, res) => {
  XPathProcessorStaticState.username = req.query.username;
  const result = XPathProcessorStaticState.process();
  return res.json({ data: result.toString() });
};
