const { Client } = require('pg');

module.exports.pgPoolQueryTernary = async (req, res) => {
    var city = req.query.city;
    const client = new Client({});
    await client.connect();
    const query = req.query.valid ? "SELECT * FROM Customers WHERE City = '" + city +"'" : "SELECT * FROM Customers WHERE City = 'Berlin'"
    const sql = req.query.valid
        ? "SELECT * FROM Customers WHERE City = $1"
        : "SELECT * FROM Customers WHERE City = 'Berlin'";
    if (req.query.valid) {
        await client.query(sql, [city]);
    } else {
        await client.query(sql);
    }
    return query
};
