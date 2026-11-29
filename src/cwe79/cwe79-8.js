module.exports.responseSendCodeClass = (req, res) => {
    var code = req.query.code;
    var cl = new InnerClass()
    return cl.classFunction(code, res);
};


class InnerClass {

    classFunction(code, res) {
        res.send(code);
        return code
    }

}
