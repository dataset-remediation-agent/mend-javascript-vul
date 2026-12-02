const { Client } = require('pg');

module.exports.pgPoolQueryTernary = async (req, res) => {
    var city = req.query.city;
    const client = new Client({});
    await client.connect();
    const query = req.query.valid ? "SELECT * FROM Customers WHERE City = $1" : "SELECT * FROM Customers WHERE City = 'Berlin'";
    const params = req.query.valid ? [city] : [];
    await client.query(query, params);
    return query
};
