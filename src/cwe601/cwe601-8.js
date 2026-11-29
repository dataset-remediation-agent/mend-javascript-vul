module.exports.redirectToUrlClass = (req, res) => {
    var url = req.query.url;
    var cl = new InnerClass()
    return cl.classFunction(url, res);
};


class InnerClass {

    classFunction(url, res) {
        res.redirect(url);
        return url
    }

}
