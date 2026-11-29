const fs = require("fs")

module.exports.readFileBranching = (req, res) => {
    const p = req.query.path;
    if (req.query.valid) {
        const file = fs.readFileSync(p);
        return {"file": file.toString()}
    } else {
        return {"file": "empty"}
    }
};
