const fs = require("fs")
const path = require("path")

module.exports.readFileConcat = (req, res) => {
    var p = req.query.path;
    p = p + "_concat"
    const baseDir = process.cwd();
    const target = path.resolve(baseDir, p);
    if (!target.startsWith(baseDir + path.sep)) {
        throw new Error("Invalid path");
    }
    const file = fs.readFileSync(target);
    return {"file": file.toString()}
};
