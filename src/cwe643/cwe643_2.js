const xpath = require("xpath");
const dom = require("xmldom").DOMParser;

export const xpathControllerBranching = (req, res) => {
  let username;

  if (req.query.use_default_username === "true") {
    username = "default";
  } else {
    username = req.query.username;
  }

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
