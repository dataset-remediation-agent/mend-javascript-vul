module.exports.responseSendCodeCallChain = (req, res) => {
    var code = req.query.code;
    return innerCall(code, res)
};

const innerCall = (code, res) => {
    res.send(code)
    return code
}
