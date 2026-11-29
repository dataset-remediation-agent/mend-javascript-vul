module.exports.redirectToUrl = (req, res) => {
    const url = req.query.url;
    res.redirect(url);
    return url
};
