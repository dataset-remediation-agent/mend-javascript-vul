module.exports.redirectToUrlBranching = (req, res) => {
    const url = req.query.url;
    if (req.query.valid) {
        res.redirect(url)
        return url
    } else {
        res.redirect("/home")
        return "/home"
    }
};
