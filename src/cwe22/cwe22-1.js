const fs = require("fs")
const path = require("path")

module.exports.readFile = (req, res) => {
    const p = req.query.path;
    const baseDir = process.cwd();
    const target = path.resolve(baseDir, p);
    if (!target.startsWith(baseDir + path.sep)) {
        throw new Error("Invalid path");
    }
    const file = fs.readFileSync(target);
    return {"file": file.toString()}
};
