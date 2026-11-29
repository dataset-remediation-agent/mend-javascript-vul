module.exports.consoleLogTernary = (req, res) => {
    var text = req.query.text;
    console.log(req.query.valid ? text + " extra text" : text);
};
