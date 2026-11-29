module.exports.redirectToUrlClassStatic = (req, res) => {
    var url = req.query.url;
    return InnerClass.staticFunction(url, res);
};


class InnerClass {

    static staticFunction(url, res)     {
        if (typeof url === 'string' && url.startsWith('/') && !url.startsWith('//')
            && !url.startsWith('/\\') && !url.includes('://') && !/[\x00-\x1f\x7f]/.test(url)) {
            res.redirect(url);
        } else {
            res.status(400).send('Invalid redirect URL.');
        }
        return url
    }

}
