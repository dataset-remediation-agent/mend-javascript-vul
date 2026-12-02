const { Client } = require('pg');

module.exports.pgPoolQueryConcat = async (req, res) => {
    var country = req.query.country;
    const query = 'SELECT * FROM Customers WHERE Country = $1';
    const params = [country];
    const client = new Client({});
    await client.connect();
    await client.query(query, params);
    return query
};
