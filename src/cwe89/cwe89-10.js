const { Client } = require('pg');

module.exports.pgPoolQueryClassStatic = async (req, res) => {
    var user = req.query.user;
    return InnerClass.staticFunction(user);
};


class InnerClass {

    static async staticFunction(user)     {
        const client = new Client({});
        await client.connect();
        const query = "INSERT INTO Users (UserName) VALUES ('" + user + "')"
        await client.query(query);
        return query
    }

}
