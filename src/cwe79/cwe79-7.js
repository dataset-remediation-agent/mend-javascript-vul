module.exports.responseSendCodeTernary = (req, res) => {
    var code = req.query.code;
    code = req.query.valid ? code + " extra text" : code
    res.send(code);
    return code
};
