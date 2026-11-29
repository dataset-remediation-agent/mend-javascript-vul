const fs = require("fs")
const path = require("path")

module.exports.readFileCallChain = (req, res) => {
    var p = req.query.path;
    return innerCall(p)
};

const innerCall = (p) => {
    // The code names no base directory: relative paths resolve against the working directory
    const baseDir = process.cwd();
    const target = path.resolve(baseDir, p);
    if (!target.startsWith(baseDir + path.sep)) {
        throw new Error("Invalid path");
    }
    const file = fs.readFileSync(target);
    return {"file": file.toString()}
}
