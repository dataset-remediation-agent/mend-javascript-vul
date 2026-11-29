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
        if (typeof url !== 'string' || !url.startsWith('/') || url.startsWith('//') || url.startsWith('/\\') || /[\t\r\n]/.test(url) || url.includes('://') || /[\x00-\x1f\x7f]/.test(url)) {
            res.status(400).send('Invalid redirect URL.');
            return url;
        }
        res.redirect(url);
        return url;
    }

}
