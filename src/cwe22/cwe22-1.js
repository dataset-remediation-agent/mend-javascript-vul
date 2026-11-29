const fs = require("fs")

module.exports.readFile = (req, res) => {
    const p = req.query.path;
    const file = fs.readFileSync(p);
    return {"file": file.toString()}
};
