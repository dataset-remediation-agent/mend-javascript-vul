const responseSendCode = require("../src/cwe79/cwe79-1.js").responseSendCode
const responseSendCodeBranching = require("../src/cwe79/cwe79-2.js").responseSendCodeBranching
const responseSendCodeConcat = require("../src/cwe79/cwe79-3.js").responseSendCodeConcat
const responseSendCodeSubstring = require("../src/cwe79/cwe79-4.js").responseSendCodeSubstring
const responseSendCodeCallChain = require("../src/cwe79/cwe79-5.js").responseSendCodeCallChain
const responseSendCodeInplaceConcat = require("../src/cwe79/cwe79-6.js").responseSendCodeInplaceConcat
const responseSendCodeTernary = require("../src/cwe79/cwe79-7.js").responseSendCodeTernary
const responseSendCodeClass = require("../src/cwe79/cwe79-8.js").responseSendCodeClass
const responseSendCodeClassState = require("../src/cwe79/cwe79-9.js").responseSendCodeClassState
const responseSendCodeClassStatic = require("../src/cwe79/cwe79-10.js").responseSendCodeClassStatic
const responseSendCodeClassStaticState = require("../src/cwe79/cwe79-11.js").responseSendCodeClassStaticState

const res = {
    send: jest.fn()
}

test('response send sends input', async () => {
    var req = { "query" : {"code" : "Code command", "valid": true }}
    const cmd = await responseSendCode(req, res)

    expect(cmd).toBe("Code command")
});

test('response send branching sends input', async () => {
    var req = { "query" : {"code" : "Code command", "valid": true }}
    const cmd = await responseSendCodeBranching(req, res)

    expect(cmd).toBe("Code command")
});

test('response send concat sends input', async () => {
    var req = { "query" : {"code" : "Code command", "valid": true }}
    var cmd = await responseSendCodeConcat(req, res)

    expect(cmd).toBe("Code command extra text")
});

test('response send substring sends input', async () => {
    var req = { "query" : {"code" : "wrapped_Code command-text", "valid": true }}
    const cmd = await responseSendCodeSubstring(req, res)
    expect(cmd).toBe("Code command")
});

test('response send call chain sends input', async () => {
    var req = { "query" : {"code" : "Code command", "valid": true }}
    const cmd = await responseSendCodeCallChain(req, res)
    expect(cmd).toBe("Code command")
});

test('response send inplace concat sends input', async () => {
    var req = { "query" : {"code" : "Code command", "valid": true }}
    const cmd = await responseSendCodeInplaceConcat(req, res)
    expect(cmd).toBe("Code command")
});

test('response send ternary sends input', async () => {
    var req = { "query" : {"code" : "Code command", "valid": true }}
    const cmd = await responseSendCodeTernary(req, res)
    expect(cmd).toBe("Code command extra text")
});

test('response send in class sends input', async () => {
    var req = { "query" : {"code" : "Code command", "valid": true }}
    const cmd = await responseSendCodeClass(req, res)
    expect(cmd).toBe("Code command")
});

test('response send in class state sends input', async () => {
    var req = { "query" : {"code" : "Code command", "valid": true }}
    const cmd = await responseSendCodeClassState(req, res)
    expect(cmd).toBe("Code command")
});

test('response send in class static sends input', async () => {
    var req = { "query" : {"code" : "Code command", "valid": true }}
    const cmd = await responseSendCodeClassStatic(req, res)
    expect(cmd).toBe("Code command")
});

test('response send in class static state sends input', async () => {
    var req = { "query" : {"code" : "Code command", "valid": true }}
    const cmd = await responseSendCodeClassStaticState(req, res)
    expect(cmd).toBe("Code command")
});
