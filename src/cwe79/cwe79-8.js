module.exports.responseSendCodeClass = (req, res) => {
    var code = req.query.code;
    var cl = new InnerClass()
    return cl.classFunction(code, res);
};


class InnerClass {

    classFunction(code, res) {
        // Encode potentially unsafe user input before sending it in an HTML response
        const safeCode = String(code)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');

        res.send(safeCode);
        return safeCode;

    }

}
