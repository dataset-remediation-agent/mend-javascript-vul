module.exports.consoleLogClass = (req, res) => {
    var text = req.query.text;
    var cl = new InnerClass()
    cl.classFunction(text);
};


class InnerClass {

    classFunction(text) {
        console.log(String(text ?? '').replace(/[^a-zA-Z0-9 _-]/g, ''));
    }

}
