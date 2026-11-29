module.exports.redirectToUrlClassState = (req, res) => {
    var url = req.query.url;
    var cl = new InnerClass(url)
    return cl.classFunction(res);
};


class InnerClass {

    constructor(url) {
        this.url = url
    }

    classFunction(res) {
        res.redirect(this.url);
        return this.url
    }

}
