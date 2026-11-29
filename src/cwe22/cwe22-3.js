const fs = require("fs")

module.exports.readFileConcat = (req, res) => {
    var p = req.query.path;
    p = p + "_concat"
    const file = fs.readFileSync(p);
    return {"file": file.toString()}
};
