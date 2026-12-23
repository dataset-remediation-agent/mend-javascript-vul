const { Client } = require('pg');

module.exports.pgPoolQueryCallChain = async (req, res) => {
    var user = req.query.user;
    return innerCall(String(user))
};

const innerCall = async (user) => {
    const client = new Client({});
    await client.connect();
    await client.query("INSERT INTO Users (UserName) VALUES ($1)", [user]);
    return "INSERT INTO Users (UserName) VALUES ('" + user + "')";
}
