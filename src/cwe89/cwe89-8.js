const { Client } = require('pg');

module.exports.pgPoolQueryClass = async (req, res) => {
    var city = req.query.city;
    var cl = new InnerClass()
    return cl.classFunction(city);
};


class InnerClass {

    async classFunction(city) {
        const client = new Client({});
        await client.connect();
        const query = 'SELECT * FROM Customers WHERE City = $1';
        const params = [city];
        await client.query(query, params);
        return query;
    }

}
