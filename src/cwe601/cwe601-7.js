module.exports.redirectToUrlTernary = (req, res) => {
    var url = req.query.url;
    url = req.query.valid ? url + "/delete" : url
    if (typeof url === 'string' && url.startsWith('/') && !url.startsWith('//')
        && !url.startsWith('/\\') && !url.includes('://') && !/[\x00-\x1f\x7f]/.test(url)) {
        res.redirect(url);
    } else {
        res.status(400).send('Invalid redirect URL.');
    }
    return url
};
