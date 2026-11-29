module.exports.consoleLogCallChain = (req, res) => {
    var text = req.query.text;
    return innerCall(text)
};

const innerCall = (text) => {
    console.log(String(text).replace(/[\r\n]/g, ''))
}
