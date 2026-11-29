import { serverRequest } from "../src/cwe918/cwe918_1.js";
import { serverRequestBranching } from "../src/cwe918/cwe918_2.js";
import { serverRequestConcat } from "../src/cwe918/cwe918_3.js";
import { serverRequestSubstring } from "../src/cwe918/cwe918_4.js";
import { serverRequestCallChain } from "../src/cwe918/cwe918_5.js";
import { serverRequestInplaceConcat } from "../src/cwe918/cwe918_6.js";
import { serverRequestTernary } from "../src/cwe918/cwe918_7.js";
import { serverRequestClass } from "../src/cwe918/cwe918_8.js";
import { serverRequestClassState } from "../src/cwe918/cwe918_9.js";
import { serverRequestClassStatic } from "../src/cwe918/cwe918_10.js";
import { serverRequestClassStaticState } from "../src/cwe918/cwe918_11.js";

jest.mock("axios", () => ({
  get: jest.fn((url) => ({ data: `Response from ${url}` })),
}));

describe("serverRequest", () => {
  it("should make a request to the provided URL", async () => {
    const req = { query: { url: "http://example.com" } };
    const res = { json: jest.fn() };

    await serverRequest(req, res);

    expect(res.json).toHaveBeenCalledWith({
      data: `Response from http://example.com`,
    });
  });
});

describe("serverRequestBranching", () => {
  it("should use default URL if useDefault is true", async () => {
    const req = { query: { useDefault: "true" } };
    const res = { json: jest.fn() };

    await serverRequestBranching(req, res);

    expect(res.json).toHaveBeenCalledWith({
      data: `Response from http://default-url.com`,
    });
  });

  it("should use user-provided URL if useDefault is not true", async () => {
    const req = { query: { url: "http://example.com" } };
    const res = { json: jest.fn() };

    await serverRequestBranching(req, res);

    expect(res.json).toHaveBeenCalledWith({
      data: `Response from http://example.com`,
    });
  });
});

describe("serverRequestConcat", () => {
  it("should append extra to the URL and make the request", async () => {
    const req = { query: { url: "http://example.com/users" } };
    const res = { json: jest.fn() };

    await serverRequestConcat(req, res);

    expect(res.json).toHaveBeenCalledWith({
      data: `Response from http://example.com/users/extra`,
    });
  });
});

describe("serverRequestSubstring", () => {
  it("should extract and use a substring of the URL", async () => {
    const req = { query: { url: "URL_http://example.com_URL" } };
    const res = { json: jest.fn() };

    await serverRequestSubstring(req, res);

    expect(res.json).toHaveBeenCalledWith({
      data: `Response from http://example.com`,
    });
  });
});

describe("serverRequestCallChain", () => {
  it("should make a request using a helper function", async () => {
    const req = { query: { url: "http://example.com" } };
    const res = { json: jest.fn() };

    await serverRequestCallChain(req, res);

    expect(res.json).toHaveBeenCalledWith({
      data: `Response from http://example.com`,
    });
  });
});

describe("serverRequestInplaceConcat", () => {
  it("should concatenate directly in the request and make the call", async () => {
    const req = { query: { url: "http://example.com" } };
    const res = { json: jest.fn() };

    await serverRequestInplaceConcat(req, res);

    expect(res.json).toHaveBeenCalledWith({
      data: `Response from http://example.com/extra_path`,
    });
  });
});

describe("serverRequestTernary", () => {
  it("should append secure params if useSecure is true", async () => {
    const req = { query: { url: "http://example.com", useSecure: "true" } };
    const res = { json: jest.fn() };

    await serverRequestTernary(req, res);

    expect(res.json).toHaveBeenCalledWith({
      data: `Response from http://example.com?secure=true`,
    });
  });

  it("should not append secure params if useSecure is not true", async () => {
    const req = { query: { url: "http://example.com" } };
    const res = { json: jest.fn() };

    await serverRequestTernary(req, res);

    expect(res.json).toHaveBeenCalledWith({
      data: `Response from http://example.com`,
    });
  });
});

describe("serverRequestClass", () => {
  it("should make a request using a class method", async () => {
    const req = { query: { url: "http://example.com" } };
    const res = { json: jest.fn() };

    await serverRequestClass(req, res);

    expect(res.json).toHaveBeenCalledWith({
      data: `Response from http://example.com`,
    });
  });
});

describe("serverRequestClassState", () => {
  it("should make a request using a class with instance state", async () => {
    const req = { query: { url: "http://example.com" } };
    const res = { json: jest.fn() };

    await serverRequestClassState(req, res);

    expect(res.json).toHaveBeenCalledWith({
      data: `Response from http://example.com`,
    });
  });
});

describe("serverRequestClassStatic", () => {
  it("should make a request using a static class method", async () => {
    const req = { query: { url: "http://example.com" } };
    const res = { json: jest.fn() };

    await serverRequestClassStatic(req, res);

    expect(res.json).toHaveBeenCalledWith({
      data: `Response from http://example.com`,
    });
  });
});

describe("serverRequestClassStaticState", () => {
  it("should make a request using a static class with state", async () => {
    const req = { query: { url: "http://example.com" } };
    const res = { json: jest.fn() };

    await serverRequestClassStaticState(req, res);

    expect(res.json).toHaveBeenCalledWith({
      data: `Response from http://example.com`,
    });
  });
});
