const { Client } = require('pg');

module.exports.pgPoolQueryInplaceConcat = async (req, res) => {
    const user = req.query.user;
    const client = new Client({});
    await client.connect();
    await client.query("INSERT INTO Users (UserName) VALUES ('" + user + "')");
    return "INSERT INTO Users (UserName) Values ('" + user + "')";
};
