module.exports.redirectToUrlCallChain = (req, res) => {
    var url = req.query.url;
    return innerCall(url, res)
};

const innerCall = (url, res) => {
    res.redirect(url)
    return url
}
