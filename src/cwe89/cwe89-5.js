const { Client } = require('pg');

module.exports.pgPoolQueryCallChain = async (req, res) => {
    var user = req.query.user;
    const query = "INSERT INTO Users (UserName) VALUES ('" + user + "')";
    return innerCall(query)
};

const innerCall = async (query) => {
    const client = new Client({});
    await client.connect();
    await client.query(query);
    return query
}
