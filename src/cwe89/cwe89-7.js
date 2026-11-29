const { Client } = require('pg');

module.exports.pgPoolQueryTernary = async (req, res) => {
    var city = req.query.city;
    const client = new Client({});
    await client.connect();
    const query = req.query.valid ? "SELECT * FROM Customers WHERE City = '" + city +"'" : "SELECT * FROM Customers WHERE City = 'Berlin'"
    await client.query(query);
    return query
};
