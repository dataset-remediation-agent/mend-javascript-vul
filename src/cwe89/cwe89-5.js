const { Client } = require('pg');

module.exports.pgPoolQueryCallChain = async (req, res) => {
    var user = req.query.user;
    const query = 'INSERT INTO Users (UserName) VALUES ($1)';
    const params = [user];
    return innerCall(query, params);
};

const innerCall = async (query, params) => {
    const client = new Client({});
    await client.connect();
    await client.query(query, params);
    return query
}
