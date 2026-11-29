module.exports.responseSendCodeInplaceConcat = (req, res) => {
    var code = req.query.code;
    res.send(code + " extra text")
    return code
};
