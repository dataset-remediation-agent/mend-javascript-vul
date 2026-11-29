module.exports.redirectToUrlConcat = (req, res) => {
    var url = req.query.url;
    url = url + "/update"
    res.redirect(url)
    return url
};
