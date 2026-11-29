module.exports.redirectToUrlClassStatic = (req, res) => {
    var url = req.query.url;
    return InnerClass.staticFunction(url, res);
};


class InnerClass {

    static staticFunction(url, res)     {
        res.redirect(url);
        return url
    }

}
