module.exports.consoleLog = (req, res) => {
    const text = req.query.text;
    console.log(String(text).replace(/[\r\n]/g, ''))
};
