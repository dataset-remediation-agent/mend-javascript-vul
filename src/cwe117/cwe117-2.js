module.exports.consoleLogBranching = (req, res) => {
    const text = req.query.text;
    if (req.query.valid) {
        console.log(String(text ?? '').replace(/[^a-zA-Z0-9 _-]/g, ''));
    } else {
        console.log("static text")
    }
};
