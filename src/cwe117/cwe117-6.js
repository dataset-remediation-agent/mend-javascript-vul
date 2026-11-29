module.exports.consoleLogInplaceConcat = (req, res) => {
    var text = req.query.text;
    console.log(String(text ?? '').replace(/[^a-zA-Z0-9 _-]/g, '') + " extra text")
};
