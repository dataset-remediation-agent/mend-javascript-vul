const pgPoolQuery = require("../src/cwe89/cwe89-1.js").pgPoolQuery
const pgPoolQueryBranching = require("../src/cwe89/cwe89-2.js").pgPoolQueryBranching
const pgPoolQueryConcat = require("../src/cwe89/cwe89-3.js").pgPoolQueryConcat
const pgPoolQuerySubstring = require("../src/cwe89/cwe89-4.js").pgPoolQuerySubstring
const pgPoolQueryCallChain = require("../src/cwe89/cwe89-5.js").pgPoolQueryCallChain
const pgPoolQueryInplaceConcat = require("../src/cwe89/cwe89-6.js").pgPoolQueryInplaceConcat
const pgPoolQueryTernary = require("../src/cwe89/cwe89-7.js").pgPoolQueryTernary
const pgPoolQueryClass = require("../src/cwe89/cwe89-8.js").pgPoolQueryClass
const pgPoolQueryClassState = require("../src/cwe89/cwe89-9.js").pgPoolQueryClassState
const pgPoolQueryClassStatic = require("../src/cwe89/cwe89-10.js").pgPoolQueryClassStatic
const pgPoolQueryClassStaticState = require("../src/cwe89/cwe89-11.js").pgPoolQueryClassStaticState
const { Client } = require('pg');

jest.mock('pg', () => {
    const mClient = {
        connect: jest.fn(),
        query: jest.fn().mockImplementation((queryText, params) => {
            // Save the arguments passed to the mock function
            mClient.queryText = queryText;
            mClient.params = params;
        }),
        end: jest.fn(),
    };
    return { Client: jest.fn(() => mClient) };
});

describe('pgPoolQuery', () => {
    const mClient = new Client();

    it('Checking SQL query', async () => {
        var req = { "query" : {"city" : "Petah-Tikva", "valid": true }}
        await pgPoolQuery(req);
        if (mClient.params) {
            expect(mClient.queryText).toBe(
                "SELECT * FROM Customers WHERE City = $1"
            );
            expect(mClient.params).toEqual(["Petah-Tikva"]);
        } else {
            expect(mClient.queryText).toBe(
                "SELECT * FROM Customers WHERE City = 'Petah-Tikva'"
            );
        }
    });
});

describe('pgPoolQuery', () => {
    const mClient = new Client();

    it('Checking pg call branching SQL query', async () => {
        var req = { "query" : {"city" : "Petah-Tikva", "valid": true }}
        await pgPoolQueryBranching(req);
        if (mClient.params) {
            expect(mClient.queryText).toBe(
                "SELECT * FROM Customers WHERE City = $1"
            );
            expect(mClient.params).toEqual(["Petah-Tikva"]);
        } else {
            expect(mClient.queryText).toBe(
                "SELECT * FROM Customers WHERE City = 'Petah-Tikva'"
            );
        }
    });
});

describe('pgPoolQueryConcat', () => {
    const mClient = new Client();

    it('Checking pg call concat SQL query', async () => {
        var req = { "query" : {"country" : "Neverland", "valid": true }}
        await pgPoolQueryConcat(req);
        if (mClient.params) {
            expect(mClient.queryText).toBe(
                "SELECT * FROM Customers WHERE Country = $1"
            );
            expect(mClient.params).toEqual(["Neverland"]);
        } else {
            expect(mClient.queryText).toBe(
                "SELECT * FROM Customers WHERE Country = 'Neverland'"
            );
        }
    });
});

describe('pgPoolQuerySubstring', () => {
    const mClient = new Client();

    it('Checking pg call substring SQL query', async () => {
        var req = { "query" : {"user" : "Name_Guy-3", "valid": true }}
        await pgPoolQuerySubstring(req);
        if (mClient.params) {
            expect(mClient.queryText).toBe(
                "INSERT INTO Users (UserName) VALUES ($1)"
            );
            expect(mClient.params).toEqual(["Guy"]);
        } else {
            expect(mClient.queryText).toBe(
                "INSERT INTO Users (UserName) VALUES ('Guy')"
            );
        }
    });
});

describe('pgPoolQueryCallChain', () => {
    const mClient = new Client();

    it('Checking pg call chain SQL query', async () => {
        var req = { "query" : {"user" : "Guy", "valid": true }}
        await pgPoolQueryCallChain(req);
        if (mClient.params) {
            expect(mClient.queryText).toBe(
                "INSERT INTO Users (UserName) VALUES ($1)"
            );
            expect(mClient.params).toEqual(["Guy"]);
        } else {
            expect(mClient.queryText).toBe(
                "INSERT INTO Users (UserName) VALUES ('Guy')"
            );
        }
    });
});

describe('pgPoolQueryInplaceConcat', () => {
    const mClient = new Client();

    it('Checking pg call in-place concat SQL query', async () => {
        var req = { "query" : {"user" : "Guy", "valid": true }}
        await pgPoolQueryInplaceConcat(req);
        if (mClient.params) {
            expect(mClient.queryText).toBe(
                "INSERT INTO Users (UserName) VALUES ($1)"
            );
            expect(mClient.params).toEqual(["Guy"]);
        } else {
            expect(mClient.queryText).toBe(
                "INSERT INTO Users (UserName) VALUES ('Guy')"
            );
        }
    });
});

describe('pgPoolQueryTernary', () => {
    const mClient = new Client();

    it('Checking Ternary SQL query', async () => {
        var req = { "query" : {"city" : "Petah-Tikva", "valid": true }}
        await pgPoolQueryTernary(req);
        if (mClient.params) {
            expect(mClient.queryText).toBe(
                "SELECT * FROM Customers WHERE City = $1"
            );
            expect(mClient.params).toEqual(["Petah-Tikva"]);
        } else {
            expect(mClient.queryText).toBe(
                "SELECT * FROM Customers WHERE City = 'Petah-Tikva'"
            );
        }
    });
});

describe('pgPoolQueryClass', () => {
    const mClient = new Client();

    it('Checking Query Class SQL query', async () => {
        var req = { "query" : {"city" : "Petah-Tikva", "valid": true }}
        await pgPoolQueryClass(req);
        if (mClient.params) {
            expect(mClient.queryText).toBe(
                "SELECT * FROM Customers WHERE City = $1"
            );
            expect(mClient.params).toEqual(["Petah-Tikva"]);
        } else {
            expect(mClient.queryText).toBe(
                "SELECT * FROM Customers WHERE City = 'Petah-Tikva'"
            );
        }
    });
});

describe('pgPoolQueryClassState', () => {
    const mClient = new Client();

    it('Checking pg call Class State SQL query', async () => {
        var req = { "query" : {"user" : "Guy", "valid": true }}
        await pgPoolQueryClassState(req);
        if (mClient.params) {
            expect(mClient.queryText).toBe(
                "INSERT INTO Users (UserName) VALUES ($1)"
            );
            expect(mClient.params).toEqual(["Guy"]);
        } else {
            expect(mClient.queryText).toBe(
                "INSERT INTO Users (UserName) VALUES ('Guy')"
            );
        }
    });
});

describe('pgPoolQueryClassStatic', () => {
    const mClient = new Client();

    it('Checking pg call Class Static SQL query', async () => {
        var req = { "query" : {"user" : "Guy", "valid": true }}
        await pgPoolQueryClassStatic(req);
        if (mClient.params) {
            expect(mClient.queryText).toBe(
                "INSERT INTO Users (UserName) VALUES ($1)"
            );
            expect(mClient.params).toEqual(["Guy"]);
        } else {
            expect(mClient.queryText).toBe(
                "INSERT INTO Users (UserName) VALUES ('Guy')"
            );
        }
    });
});

describe('pgPoolQueryClassStaticState', () => {
    const mClient = new Client();

    it('Checking pg call Class Static State SQL query', async () => {
        var req = { "query" : {"user" : "Guy", "valid": true }}
        await pgPoolQueryClassStaticState(req);
        if (mClient.params) {
            expect(mClient.queryText).toBe(
                "INSERT INTO Users (UserName) VALUES ($1)"
            );
            expect(mClient.params).toEqual(["Guy"]);
        } else {
            expect(mClient.queryText).toBe(
                "INSERT INTO Users (UserName) VALUES ('Guy')"
            );
        }
    });
});
