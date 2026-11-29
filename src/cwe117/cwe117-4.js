module.exports.consoleLogSubstring = (req, res) => {
    var text = req.query.text;
    text = text.substring(text.indexOf("_") + 1, text.indexOf("-"))
    console.log(text)
};
