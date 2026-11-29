const fs = require("fs")
const path = require('path')

module.exports.readFileClass = (req, res) => {
    var path = req.query.path;
    var cl = new InnerClass()
    const file = cl.classFunction(path);
    return {"file": file.toString()}
};


class InnerClass {

    classFunction(p) {
        // The code names no base directory: relative paths resolve against the working directory
        const baseDir = process.cwd();
        const target = path.resolve(baseDir, p);
        if (!target.startsWith(baseDir + path.sep)) {
            throw new Error('Invalid path');
        }
        return fs.readFileSync(target);
    }

}
