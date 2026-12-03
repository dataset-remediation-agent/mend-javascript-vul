const { Client } = require('pg');

module.exports.pgPoolQuery = async (req, res) => {
    const city = req.query.city;
    const query = "SELECT * FROM Customers WHERE City = $1";
    const client = new Client({});

    await client.connect();
    const result = await client.query(query, [city]);
    await client.end();

    return result;
};
