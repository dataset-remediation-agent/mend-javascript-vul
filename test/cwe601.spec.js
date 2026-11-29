const redirectToUrl = require("../src/cwe601/cwe601-1.js").redirectToUrl
const redirectToUrlBranching = require("../src/cwe601/cwe601-2.js").redirectToUrlBranching
const redirectToUrlConcat = require("../src/cwe601/cwe601-3.js").redirectToUrlConcat
const redirectToUrlSubstring = require("../src/cwe601/cwe601-4.js").redirectToUrlSubstring
const redirectToUrlCallChain = require("../src/cwe601/cwe601-5.js").redirectToUrlCallChain
const redirectToUrlInplaceConcat = require("../src/cwe601/cwe601-6.js").redirectToUrlInplaceConcat
const redirectToUrlTernary = require("../src/cwe601/cwe601-7.js").redirectToUrlTernary
const redirectToUrlClass = require("../src/cwe601/cwe601-8.js").redirectToUrlClass
const redirectToUrlClassState = require("../src/cwe601/cwe601-9.js").redirectToUrlClassState
const redirectToUrlClassStatic = require("../src/cwe601/cwe601-10.js").redirectToUrlClassStatic
const redirectToUrlClassStaticState = require("../src/cwe601/cwe601-11.js").redirectToUrlClassStaticState

const res = {
    redirect: jest.fn()
}

test('response send sends input', async () => {
    var req = { "query" : {"url" : "/user/1", "valid": true }}
    const cmd = await redirectToUrl(req, res)

    expect(cmd).toBe("/user/1")
});

test('response send branching sends input', async () => {
    var req = { "query" : {"url" : "/user/2", "valid": true }}
    const cmd = await redirectToUrlBranching(req, res)

    expect(cmd).toBe("/user/2")
});

test('response send concat sends input', async () => {
    var req = { "query" : {"url" : "/user/3", "valid": true }}
    var cmd = await redirectToUrlConcat(req, res)

    expect(cmd).toBe("/user/3/update")
});

test('response send substring sends input', async () => {
    var req = { "query" : {"url" : "wrapped_/user/4-text", "valid": true }}
    const cmd = await redirectToUrlSubstring(req, res)
    expect(cmd).toBe("/user/4")
});

test('response send call chain sends input', async () => {
    var req = { "query" : {"url" : "/user/5", "valid": true }}
    const cmd = await redirectToUrlCallChain(req, res)
    expect(cmd).toBe("/user/5")
});

test('response send inplace concat sends input', async () => {
    var req = { "query" : {"url" : "/user/6", "valid": true }}
    const cmd = await redirectToUrlInplaceConcat(req, res)
    expect(cmd).toBe("/user/6/update")
});

test('response send ternary sends input', async () => {
    var req = { "query" : {"url" : "/user/7", "valid": true }}
    const cmd = await redirectToUrlTernary(req, res)
    expect(cmd).toBe("/user/7/delete")
});

test('response send in class sends input', async () => {
    var req = { "query" : {"url" : "/user/8", "valid": true }}
    const cmd = await redirectToUrlClass(req, res)
    expect(cmd).toBe("/user/8")
});

test('response send in class state sends input', async () => {
    var req = { "query" : {"url" : "/user/9", "valid": true }}
    const cmd = await redirectToUrlClassState(req, res)
    expect(cmd).toBe("/user/9")
});

test('response send in class static sends input', async () => {
    var req = { "query" : {"url" : "/user/10", "valid": true }}
    const cmd = await redirectToUrlClassStatic(req, res)
    expect(cmd).toBe("/user/10")
});

test('response send in class static state sends input', async () => {
    var req = { "query" : {"url" : "/user/11", "valid": true }}
    const cmd = await redirectToUrlClassStaticState(req, res)
    expect(cmd).toBe("/user/11")
});
