var escapeHtml = require('escape-html');
module.exports.responseSendCodeSubstring = (req, res) => {
    var code = req.query.code;
    code = code.substring(code.indexOf("_") + 1, code.indexOf("-"))
    res.send(escapeHtml(code))
    return code
};
