const { Client } = require('pg');

module.exports.pgPoolQueryClassStaticState = async (req, res) => {
    InnerClass.user = req.query.user
    return InnerClass.staticFunction();
};


class InnerClass {

    static user

    static async staticFunction()     {
        const client = new Client({});
        await client.connect();
        const query = "INSERT INTO Users (UserName) VALUES ($1)";
        await client.query(query, [this.user]);
        return query
    }

}
