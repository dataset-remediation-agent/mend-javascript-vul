const fs = require("fs")

module.exports.readFileTernary = (req, res) => {
    var p = req.query.path;
    const file = fs.readFileSync(req.query.valid ? p + "_concat" : p);
    return {"file": file.toString()}
};
