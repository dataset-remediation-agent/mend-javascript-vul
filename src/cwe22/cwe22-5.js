const fs = require("fs")

module.exports.readFileCallChain = (req, res) => {
    var p = req.query.path;
    return innerCall(p)
};

const innerCall = (p) => {
    const file = fs.readFileSync(p);
    return {"file": file.toString()}
}
