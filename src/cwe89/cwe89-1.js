const { Client } = require('pg');

module.exports.pgPoolQuery = async (req, res) => {
    const city = req.query.city;
    const query = "SELECT * FROM Customers WHERE City = '" + city +"'";
    const client = new Client({});

    await client.connect();
    const result = await client.query(query);
    await client.end();

    return result;
};
