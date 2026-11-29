module.exports.consoleLogClassStatic = (req, res) => {
    var text = req.query.text;
    InnerClass.staticFunction(text);
};


class InnerClass {

    static staticFunction(text)     {
        console.log(text);
    }

}
