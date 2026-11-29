module.exports.consoleLogBranching = (req, res) => {
    const text = req.query.text;
    if (req.query.valid) {
        console.log(text)
    } else {
        console.log("static text")
    }
};
