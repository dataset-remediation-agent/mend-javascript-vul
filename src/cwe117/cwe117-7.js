module.exports.consoleLogTernary = (req, res) => {
    var text = req.query.text;
    var sanitizedText = String(text ?? '').replace(/[^a-zA-Z0-9 _-]/g, '');
    console.log(req.query.valid ? sanitizedText + " extra text" : sanitizedText);
};
