var escapeHtml = require('escape-html');
module.exports.responseSendCodeBranching = (req, res) => {
    const code = req.query.code;
    if (req.query.valid) {
        res.send(escapeHtml(code))
        return code
    } else {
        res.send("static text")
        return "static text"
    }
};
