module.exports.redirectToUrlClassStaticState = (req, res) => {
    InnerClass.urlVar = req.query.url
    return InnerClass.staticFunction(res)
};


class InnerClass {

    static urlVar

    static staticFunction(res)     {
        const url = this.urlVar;
        if (typeof url === 'string' && url.startsWith('/') && !url.startsWith('//')
            && !url.startsWith('/\\') && !url.includes('://') && !/[\x00-\x1f\x7f]/.test(url)) {
            res.redirect(url);
        } else {
            res.status(400).send('Invalid redirect URL.');
        }
        return url;
    }

}
