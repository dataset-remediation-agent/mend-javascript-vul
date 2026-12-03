const { Client } = require('pg');

module.exports.pgPoolQueryConcat = async (req, res) => {
    var country = req.query.country;
    var query = "SELECT * FROM Customers WHERE Country = $1";
    const client = new Client({});
    await client.connect();
    await client.query(query, [country]);
    return query
};
