module.exports.consoleLogConcat = (req, res) => {
    var text = req.query.text;
    text = text + " extra text"
    console.log(String(text ?? '').replace(/[^a-zA-Z0-9 _-]/g, ''))
};
