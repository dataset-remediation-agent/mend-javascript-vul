var escapeHtml = require('escape-html');
module.exports.responseSendCodeInplaceConcat = (req, res) => {
    var code = req.query.code;
    res.send(escapeHtml(code + " extra text"))
    return code
};
