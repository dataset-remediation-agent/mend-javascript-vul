module.exports.redirectToUrlSubstring = (req, res) => {
    var url = req.query.url;
    url = url.substring(url.indexOf("_") + 1, url.indexOf("-"))
    res.redirect(url)
    return url
};
