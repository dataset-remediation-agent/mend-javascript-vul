var escapeHtml = require('escape-html');
module.exports.responseSendCodeTernary = (req, res) => {
    var code = req.query.code;
    code = req.query.valid ? code + " extra text" : code
    res.send(escapeHtml(code));
    return code
};
