const fs = require("fs")
const path = require('path')

module.exports.readFileClassStatic = (req, res) => {
    var p = req.query.path;
    const file = InnerClass.staticFunction(p);
    return {"file": file.toString()}
};


class InnerClass {

    static staticFunction(p)     {
        // The code names no base directory: relative paths resolve against the working directory
        const baseDir = process.cwd();
        const target = path.resolve(baseDir, p);
        if (!target.startsWith(baseDir + path.sep)) {
            throw new Error('Invalid path');
        }
        return fs.readFileSync(target);
    }

}
