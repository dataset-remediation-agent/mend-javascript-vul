const fs = require("fs")
const path = require("path")

module.exports.readFileClassStaticState = (req, res) => {
    InnerClass.pathVar = req.query.path
    const file = InnerClass.staticFunction();
    return {"file": file.toString()}
};


class InnerClass {

    static pathVar

    static staticFunction()     {
        // The code names no base directory: relative paths resolve against the working directory
        const baseDir = process.cwd();
        const target = path.resolve(baseDir, this.pathVar);
        if (!target.startsWith(baseDir + path.sep)) {
            throw new Error("Invalid path");
        }
        return fs.readFileSync(target);

    }

}
