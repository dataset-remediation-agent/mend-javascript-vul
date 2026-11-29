const { Client } = require('pg');

module.exports.pgPoolQueryBranching = async (req, res) => {
    const city = req.query.city;
    const client = new Client({});
    await client.connect();
    var query;
    if (req.query.valid) {
        query = "SELECT * FROM Customers WHERE City = $1";
        await client.query(query, [city]);
    } else {
        query = "SELECT * FROM Customers WHERE City = Haifa";
        await client.query(query);
    }
    return query;
};
