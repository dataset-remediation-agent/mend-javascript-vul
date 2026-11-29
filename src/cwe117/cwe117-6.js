module.exports.consoleLogInplaceConcat = (req, res) => {
    var text = req.query.text;
    console.log(text + " extra text")
};
