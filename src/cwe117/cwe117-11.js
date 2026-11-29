module.exports.consoleLogClassStaticState = (req, res) => {
    InnerClass.textVar = req.query.text
    InnerClass.staticFunction();
};


class InnerClass {

    static textVar

    static staticFunction()     {
        console.log(String(this.textVar).replace(/[\r\n]/g, ''));
    }

}
