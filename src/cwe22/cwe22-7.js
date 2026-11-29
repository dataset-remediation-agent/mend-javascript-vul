const fs = require("fs")
const path = require('path')

module.exports.readFileTernary = (req, res) => {
    var p = req.query.path;
    // The code names no base directory: relative paths resolve against the working directory
    const baseDir = process.cwd();
    const target = path.resolve(baseDir, req.query.valid ? p + "_concat" : p);
    if (!target.startsWith(baseDir + path.sep)) {
        throw new Error('Invalid path');
    }
    const file = fs.readFileSync(target);
    return {"file": file.toString()}
};
