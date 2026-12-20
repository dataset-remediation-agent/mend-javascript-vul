const { Client } = require('pg');
module.exports.pgPoolQuerySubstring = async (req, res) => {
    var user = req.query.user;
    user = user.substring(user.indexOf("_") + 1, user.indexOf("-"))
    const query = "INSERT INTO Users (UserName) VALUES ('" + user + "')";
    const client = new Client({});
    await client.connect();
    await client.query("INSERT INTO Users (UserName) VALUES ($1)", [user]);
    return query
};
