module.exports.consoleLogConcat = (req, res) => {
    var text = req.query.text;
    text = text + " extra text"
    console.log(text)
};
