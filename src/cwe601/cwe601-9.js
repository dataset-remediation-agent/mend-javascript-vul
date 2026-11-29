module.exports.redirectToUrlClassState = (req, res) => {
    var url = req.query.url;
    var cl = new InnerClass(url)
    return cl.classFunction(res);
};


class InnerClass {

    constructor(url) {
        this.url = url;
    }

    classFunction(res) {
        const url = this.url;
        if (typeof url !== 'string' || !url.startsWith('/') || url.startsWith('//') || url.startsWith('/\\') || /[\t\r\n]/.test(url) || url.includes('://')) {
            res.redirect('/');
            return '/';
        }
        res.redirect(url);
        return url;

    }

}
