const fs = require("fs")

module.exports.readFileClassStaticState = (req, res) => {
    InnerClass.pathVar = req.query.path
    const file = InnerClass.staticFunction();
    return {"file": file.toString()}
};


class InnerClass {

    static pathVar

    static staticFunction()     {
        return fs.readFileSync(this.pathVar);
    }

}
