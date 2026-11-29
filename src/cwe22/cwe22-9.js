const fs = require("fs")

module.exports.readFileClassState = (req, res) => {
    var p = req.query.path;
    var cl = new InnerClass(p)
    const file = cl.classFunction();
    return {"file": file.toString()}
};


class InnerClass {

    constructor(p) {
        this.p = p
    }

    classFunction() {
        return fs.readFileSync(this.p);
    }

}
