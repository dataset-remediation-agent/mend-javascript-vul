module.exports.redirectToUrl = (req, res) => {
    const url = req.query.url;
    if (typeof url === 'string' && url.startsWith('/') && !url.startsWith('//')
        && !url.startsWith('/\\') && !url.includes('://') && !/[\x00-\x1f\x7f]/.test(url)) {
        res.redirect(url);
    } else {
        res.status(400).send('Invalid redirect URL.');
    }
    return url
};
