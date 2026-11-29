const fs = require("fs")

module.exports.readFileSubstring = (req, res) => {
    var p = req.query.path;
    p = p.substring(p.indexOf("_") + 1, p.indexOf("-"))
    const file = fs.readFileSync(p);
    return {"file": file.toString()}
};
