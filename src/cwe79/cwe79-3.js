module.exports.responseSendCodeConcat = (req, res) => {
    var code = req.query.code;
    code = code + " extra text"
    res.send(code)
    return code
};
