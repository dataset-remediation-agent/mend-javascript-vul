var escapeHtml = require('escape-html');
module.exports.responseSendCodeClassState = (req, res) => {
    var code = req.query.code;
    var cl = new InnerClass(code)
    return cl.classFunction(res);
};


class InnerClass {

    constructor(code) {
        this.code = code
    }

    classFunction(res) {
        res.send(escapeHtml(this.code));
        return this.code
    }

}
