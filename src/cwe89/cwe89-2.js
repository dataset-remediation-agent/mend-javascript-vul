const { Client } = require('pg');

module.exports.pgPoolQueryBranching = async (req, res) => {
    const city = req.query.city;
    const client = new Client({});
    await client.connect();
    let query;
    let params;
    if (req.query.valid) {
        query = "SELECT * FROM Customers WHERE City = $1";
        params = [city];
    } else {
        query = "SELECT * FROM Customers WHERE City = $1";
        params = ['Haifa'];
    }
    await client.query(query, params);
    return query;
};
