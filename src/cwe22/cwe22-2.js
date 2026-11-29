const fs = require("fs")
const path = require("path");

module.exports.readFileBranching = (req, res) => {
    const rawPath = req.query.path;
    const baseDir = path.resolve(".");
    const p = path.resolve(baseDir, rawPath || "");
    if (req.query.valid && p.startsWith(baseDir + path.sep)) {
        const file = fs.readFileSync(p);
        return {"file": file.toString()}
    } else {
        return {"file": "empty"}
    }
};
