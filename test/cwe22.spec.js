const readFile = require("../src/cwe22/cwe22-1.js").readFile
const readFileBranching = require("../src/cwe22/cwe22-2.js").readFileBranching
const readFileConcat = require("../src/cwe22/cwe22-3.js").readFileConcat
const readFileSubstring = require("../src/cwe22/cwe22-4.js").readFileSubstring
const readFileCallChain = require("../src/cwe22/cwe22-5.js").readFileCallChain
const readFileInplaceConcat = require("../src/cwe22/cwe22-6.js").readFileInplaceConcat
const readFileTernary = require("../src/cwe22/cwe22-7.js").readFileTernary
const readFileClass = require("../src/cwe22/cwe22-8.js").readFileClass
const readFileClassState = require("../src/cwe22/cwe22-9.js").readFileClassState
const readFileClassStatic = require("../src/cwe22/cwe22-10.js").readFileClassStatic
const readFileClassStaticState = require("../src/cwe22/cwe22-11.js").readFileClassStaticState

const res = {
    redirect: jest.fn(),
    status: jest.fn()
}

test('readFile reads file', () => {
    var req = { "query" : {"path" : "./test_input/file1"}}
    var response = readFile(req, res);
    expect(response.file).toBe('some text there')
});

test('readFileBranching reads file', () => {
    var req = { "query" : {"path" : "./test_input/file1", "valid": true }}
    var response = readFileBranching(req, res);
    expect(response.file).toBe('some text there')
});

test('readFileConcat reads file', () => {
    var req = { "query" : {"path" : "./test_input/file1", "valid": true }}
    var response = readFileConcat(req, res);
    expect(response.file).toBe('some extra text there')
});

test('readFileSubstring reads file', () => {
    var req = { "query" : {"path" : "my_test_input/file1-file", "valid": true }}
    var response = readFileSubstring(req, res);
    expect(response.file).toBe('some text there')
});


test('readFileCallChain reads file', () => {
    var req = { "query" : {"path" : "test_input/file1", "valid": true }}
    var response = readFileCallChain(req, res);
    expect(response.file).toBe('some text there')
});

test('readFileInplaceConcat reads file', () => {
    var req = { "query" : {"path" : "test_input/file1", "valid": true }}
    var response = readFileInplaceConcat(req, res);
    expect(response.file).toBe('some extra text there')
});

test('readFileTernary reads file', () => {
    var req = { "query" : {"path" : "test_input/file1", "valid": true }}
    var response = readFileTernary(req, res);
    expect(response.file).toBe('some extra text there')
});

test('readFileClass reads file', () => {
    var req = { "query" : {"path" : "test_input/file1", "valid": true }}
    var response = readFileClass(req, res);
    expect(response.file).toBe('some text there')
});

test('readFileClass reads file', () => {
    var req = { "query" : {"path" : "test_input/file1", "valid": true }}
    var response = readFileClassState(req, res);
    expect(response.file).toBe('some text there')
});

test('readFileClassStatic reads file', () => {
    var req = { "query" : {"path" : "test_input/file1", "valid": true }}
    var response = readFileClassStatic(req, res);
    expect(response.file).toBe('some text there')
});

test('readFileClassStaticState reads file', () => {
    var req = { "query" : {"path" : "test_input/file1", "valid": true }}
    var response = readFileClassStaticState(req, res);
    expect(response.file).toBe('some text there')
});
