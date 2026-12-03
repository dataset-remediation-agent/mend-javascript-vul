const { Client } = require('pg');

module.exports.pgPoolQueryCallChain = async (req, res) => {
    var user = req.query.user;
    const query = "INSERT INTO Users (UserName) VALUES ($1)";
    return innerCall({ text: query, values: [user] });
};

const innerCall = async (queryConfig) => {
    const client = new Client({});
    await client.connect();
    await client.query(queryConfig.text, queryConfig.values);
    return queryConfig.text;
}
