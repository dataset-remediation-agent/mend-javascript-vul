module.exports.responseSendCode = (req, res) => {
    const code = req.query.code;
    res.send(code);
    return code
};
