module.exports.redirectToUrlInplaceConcat = (req, res) => {
    var url = req.query.url;
    if (typeof url === 'string' && url.startsWith('/') && !url.startsWith('//') && !url.startsWith('/\\') && !/[\x00-\x1f]/.test(url)) {
        res.redirect(url + "/update")
    } else {
        res.redirect('/update')
    }
    return url + "/update"
};
