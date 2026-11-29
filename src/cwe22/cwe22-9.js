const fs = require("fs")
const path = require('path')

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
        // The code names no base directory: relative paths resolve against the working directory
        const baseDir = process.cwd();
        const target = path.resolve(baseDir, this.p);
        if (!target.startsWith(baseDir + path.sep)) {
            throw new Error('Invalid path');
        }
        return fs.readFileSync(target);

    }

}
