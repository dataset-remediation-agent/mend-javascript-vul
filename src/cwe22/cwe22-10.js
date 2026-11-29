const fs = require("fs")

module.exports.readFileClassStatic = (req, res) => {
    var p = req.query.path;
    const file = InnerClass.staticFunction(p);
    return {"file": file.toString()}
};


class InnerClass {

    static staticFunction(p)     {
        return fs.readFileSync(p);
    }

}
