const fs = require("fs")

module.exports.readFileInplaceConcat = (req, res) => {
    var p = req.query.path;
    const file = fs.readFileSync(p + "_concat");
    return {"file": file.toString()}
};
