var escapeHtml = require('escape-html');
module.exports.responseSendCodeConcat = (req, res) => {
    var code = req.query.code;
    code = code + " extra text"
    res.send(escapeHtml(code))
    return code
};
