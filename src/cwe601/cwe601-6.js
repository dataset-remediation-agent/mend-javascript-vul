module.exports.redirectToUrlInplaceConcat = (req, res) => {
    var url = req.query.url;
    res.redirect(url + "/update")
    return url + "/update"
};
