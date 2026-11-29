module.exports.consoleLogClassStatic = (req, res) => {
    var text = req.query.text;
    InnerClass.staticFunction(text);
};


class InnerClass {

    static staticFunction(text)     {
        console.log(String(text ?? '').replace(/[^a-zA-Z0-9 _-]/g, ''));
    }

}
