const fs = require("fs")

module.exports.readFileClass = (req, res) => {
    var path = req.query.path;
    var cl = new InnerClass()
    const file = cl.classFunction(path);
    return {"file": file.toString()}
};


class InnerClass {

    classFunction(p) {
        return fs.readFileSync(p);
    }

}
