module.exports.consoleLog = (req, res) => {
    const text = req.query.text;
    console.log(text)
};
