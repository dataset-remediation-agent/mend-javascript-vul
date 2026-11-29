const consoleLog = require("../src/cwe117/cwe117-1.js").consoleLog
const consoleLogBranching = require("../src/cwe117/cwe117-2.js").consoleLogBranching
const consoleLogConcat = require("../src/cwe117/cwe117-3.js").consoleLogConcat
const consoleLogSubstring = require("../src/cwe117/cwe117-4.js").consoleLogSubstring
const consoleLogCallChain = require("../src/cwe117/cwe117-5.js").consoleLogCallChain
const consoleLogInplaceConcat = require("../src/cwe117/cwe117-6.js").consoleLogInplaceConcat
const consoleLogTernary = require("../src/cwe117/cwe117-7.js").consoleLogTernary
const consoleLogClass = require("../src/cwe117/cwe117-8.js").consoleLogClass
const consoleLogClassState = require("../src/cwe117/cwe117-9.js").consoleLogClassState
const consoleLogClassStatic = require("../src/cwe117/cwe117-10.js").consoleLogClassStatic
const consoleLogClassStaticState = require("../src/cwe117/cwe117-11.js").consoleLogClassStaticState

test('console.log writes to console', () => {
    var result = []
    jest.spyOn(console, "log").mockImplementation((f) => {result.push(f)});

    var req = { "query" : {"text" : "ConsoleLog call", "valid": true }}
    consoleLog(req, {})

    expect(result.length).toBe(1)
    expect(result[0]).toBe("ConsoleLog call")
});

test('console.log branching writes to console', () => {
    var result = []
    jest.spyOn(console, "log").mockImplementation((f) => {result.push(f)});

    var req = { "query" : {"text" : "ConsoleLog call", "valid": true }}
    consoleLogBranching(req, {})

    expect(result.length).toBe(1)
    expect(result[0]).toBe("ConsoleLog call")
});

test('console.log concat writes to console', () => {
    var result = []
    jest.spyOn(console, "log").mockImplementation((f) => {result.push(f)});

    var req = { "query" : {"text" : "ConsoleLog call", "valid": true }}
    consoleLogConcat(req, {})

    expect(result.length).toBe(1)
    expect(result[0]).toBe("ConsoleLog call extra text")
});

test('console.log substring writes to console', () => {
    var result = []
    jest.spyOn(console, "log").mockImplementation((f) => {result.push(f)});

    var req = { "query" : {"text" : "wrapped_ConsoleLog call-text", "valid": true }}
    consoleLogSubstring(req, {})

    expect(result.length).toBe(1)
    expect(result[0]).toBe("ConsoleLog call")
});

test('console.log call chain writes to console', () => {
    var result = []
    jest.spyOn(console, "log").mockImplementation((f) => {result.push(f)});

    var req = { "query" : {"text" : "ConsoleLog call", "valid": true }}
    consoleLogCallChain(req, {})

    expect(result.length).toBe(1)
    expect(result[0]).toBe("ConsoleLog call")
});

test('console.log inplace concat writes to console', () => {
    var result = []
    jest.spyOn(console, "log").mockImplementation((f) => {result.push(f)});

    var req = { "query" : {"text" : "ConsoleLog call", "valid": true }}
    consoleLogInplaceConcat(req, {})

    expect(result.length).toBe(1)
    expect(result[0]).toBe("ConsoleLog call extra text")
});

test('console.log ternary writes to console', () => {
    var result = []
    jest.spyOn(console, "log").mockImplementation((f) => {result.push(f)});

    var req = { "query" : {"text" : "ConsoleLog call", "valid": true }}
    consoleLogTernary(req, {})

    expect(result.length).toBe(1)
    expect(result[0]).toBe("ConsoleLog call extra text")
});

test('console.log in class writes to console', () => {
    var result = []
    jest.spyOn(console, "log").mockImplementation((f) => {result.push(f)});

    var req = { "query" : {"text" : "ConsoleLog call", "valid": true }}
    consoleLogClass(req, {})

    expect(result.length).toBe(1)
    expect(result[0]).toBe("ConsoleLog call")
});

test('console.log in class state writes to console', () => {
    var result = []
    jest.spyOn(console, "log").mockImplementation((f) => {result.push(f)});

    var req = { "query" : {"text" : "ConsoleLog call", "valid": true }}
    consoleLogClassState(req, {})

    expect(result.length).toBe(1)
    expect(result[0]).toBe("ConsoleLog call")
});

test('console.log in class static writes to console', () => {
    var result = []
    jest.spyOn(console, "log").mockImplementation((f) => {result.push(f)});

    var req = { "query" : {"text" : "ConsoleLog call", "valid": true }}
    consoleLogClassStatic(req, {})

    expect(result.length).toBe(1)
    expect(result[0]).toBe("ConsoleLog call")
});

test('console.log in class static state writes to console', () => {
    var result = []
    jest.spyOn(console, "log").mockImplementation((f) => {result.push(f)});

    var req = { "query" : {"text" : "ConsoleLog call", "valid": true }}
    consoleLogClassStaticState(req, {})

    expect(result.length).toBe(1)
    expect(result[0]).toBe("ConsoleLog call")
});
