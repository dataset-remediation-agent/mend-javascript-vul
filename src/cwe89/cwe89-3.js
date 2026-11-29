const { Client } = require('pg');

module.exports.pgPoolQueryConcat = async (req, res) => {
    var country = req.query.country;
    var query = "SELECT * FROM Customers"
    query = query + " WHERE Country = '" + country + "'";
    const client = new Client({});
    await client.connect();
    await client.query(query);
    return query
};
