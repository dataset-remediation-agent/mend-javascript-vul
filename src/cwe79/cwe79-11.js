var escapeHtml = require('escape-html');
module.exports.responseSendCodeClassStaticState = (req, res) => {
    InnerClass.codeVar = req.query.code
    return InnerClass.staticFunction(res)
};


class InnerClass {

    static codeVar

    static staticFunction(res)     {
        res.send(escapeHtml(this.codeVar))
        return this.codeVar
    }

}
