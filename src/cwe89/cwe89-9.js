const { Client } = require('pg');

module.exports.pgPoolQueryClassState = async (req, res) => {
    var user = req.query.user;
    var cl = new InnerClass(user)
    return cl.classFunction();
};


class InnerClass {

    constructor(user) {
        this.user = user
    }

    async classFunction() {
        const client = new Client({});
        await client.connect();
        const query = 'INSERT INTO Users (UserName) VALUES ($1)';
        const params = [this.user];
        await client.query(query, params);
        return query
    }

}
