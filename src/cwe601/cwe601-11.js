module.exports.redirectToUrlClassStaticState = (req, res) => {
    InnerClass.urlVar = req.query.url
    return InnerClass.staticFunction(res)
};


class InnerClass {

    static urlVar

    static staticFunction(res)     {
        res.redirect(this.urlVar)
        return this.urlVar
    }

}
