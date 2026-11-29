module.exports.responseSendCodeClassStatic = (req, res) => {
    var code = req.query.code;
    return InnerClass.staticFunction(code, res);
};


class InnerClass {

    static staticFunction(code, res)     {
        res.send(code);
        return code
    }

}
