const { Client } = require('pg');

module.exports.pgPoolQueryTernary = async (req, res) => {
    var city = req.query.city;
    const client = new Client({});
    let query, params;
    if (req.query.valid) {
        query = 'SELECT * FROM Customers WHERE City = $1';
        params = [city];
    } else {
        query = 'SELECT * FROM Customers WHERE City = $1';
        params = ['Berlin'];
    }
    await client.connect();
    await client.query(query, params);
    return query
};
