const xpath = require("xpath");
const dom = require("xmldom").DOMParser;

export const xpathControllerSubstring = (req, res) => {
  let username = req.query.username;

  username = username.substring(
    username.indexOf("_") + 1,
    username.lastIndexOf("_")
  );

  const xml = `<root><users><user><login>admin</login><home_dir>/home/admin</home_dir></user></users></root>`;
  const root = new dom().parseFromString(xml);
  const xpathExpr = xpath.parse(
    "//users/user[login/text()=$username]/home_dir/text()"
  );
  const result = xpathExpr.select({
    node: root,
    variables: { username: String(username ?? "") },
  });
  return res.json({ data: result.toString() });
};
