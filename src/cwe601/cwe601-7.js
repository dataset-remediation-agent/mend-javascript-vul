module.exports.redirectToUrlTernary = (req, res) => {
    var url = req.query.url;
    url = req.query.valid ? url + "/delete" : url
    res.redirect(url);
    return url
};
