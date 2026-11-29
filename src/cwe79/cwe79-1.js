var escapeHtml = require('escape-html');
module.exports.responseSendCode = (req, res) => {
    const code = req.query.code;
    res.send(escapeHtml(code));
    return code
};
