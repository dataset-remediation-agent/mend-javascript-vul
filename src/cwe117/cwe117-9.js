module.exports.consoleLogClassState = (req, res) => {
    var text = req.query.text;
    var cl = new InnerClass(text)
    cl.classFunction();
};


class InnerClass {

    constructor(text) {
        this.text = text
    }

    classFunction() {
        console.log(this.text);
    }

}
