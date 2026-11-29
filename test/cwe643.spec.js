import { xpathController } from "../src/cwe643/cwe643_1.js";
import { xpathControllerBranching } from "../src/cwe643/cwe643_2.js";
import { xpathControllerConcat } from "../src/cwe643/cwe643_3.js";
import { xpathControllerSubstring } from "../src/cwe643/cwe643_4.js";
import { xpathControllerCallChain } from "../src/cwe643/cwe643_5.js";
import { xpathControllerInplaceConcat } from "../src/cwe643/cwe643_6.js";
import { xpathControllerTernary } from "../src/cwe643/cwe643_7.js";
import { xpathControllerClass } from "../src/cwe643/cwe643_8.js";
import { xpathControllerClassState } from "../src/cwe643/cwe643_9.js";
import { xpathControllerClassStatic } from "../src/cwe643/cwe643_10.js";
import { xpathControllerClassStaticState } from "../src/cwe643/cwe643_11.js";

// jest.mock("xpath", () => ({
//   parse: jest.fn((xpathString) => ({
//     select: jest.fn(() => [{ value: xpathString }]),
//   })),
// }));

describe("xpathController", () => {
  it("should return the xpath expression", () => {
    const req = { query: { username: "admin" } };
    const res = { json: jest.fn() };

    xpathController(req, res);
    expect(res.json).toHaveBeenCalledWith({
      data: "/home/admin",
    });
  });
});

describe("xpathControllerBranching", () => {
  it("should return the xpath expression with default username if use_default_username is true", () => {
    const req = { query: { use_default_username: "true" } };
    const res = { json: jest.fn() };

    xpathControllerBranching(req, res);

    expect(res.json).toHaveBeenCalledWith({
      data: "",
    });
  });

  it("should return the xpath expression with user provided username if use_default_username is not true", () => {
    const req = { query: { username: "admin" } };
    const res = { json: jest.fn() };

    xpathControllerBranching(req, res);
    expect(res.json).toHaveBeenCalledWith({
      data: "/home/admin",
    });
  });
});

describe("xpathControllerConcat", () => {
  it("should return the xpath expression with concatenated username", () => {
    const req = { query: { username: "admin" } };
    const res = { json: jest.fn() };

    xpathControllerConcat(req, res);

    expect(res.json).toHaveBeenCalledWith({
      data: "/home/admin",
    });
  });
});

describe("xpathControllerSubstring", () => {
  it("should return the xpath expression with substringed username", () => {
    const req = { query: { username: "prefix_admin_suffix" } };
    const res = { json: jest.fn() };

    xpathControllerSubstring(req, res);
    expect(res.json).toHaveBeenCalledWith({
      data: "/home/admin",
    });
  });
});

describe("xpathControllerCallChain", () => {
  it("should return the xpath expression using call chain", () => {
    const req = { query: { username: "admin" } };
    const res = { json: jest.fn() };

    xpathControllerCallChain(req, res);
    expect(res.json).toHaveBeenCalledWith({
      data: "/home/admin",
    });
  });
});

describe("xpathControllerInplaceConcat", () => {
  it("should return the xpath expression with in-place concatenated username", () => {
    const req = { query: { username: "admin" } };
    const res = { json: jest.fn() };

    xpathControllerInplaceConcat(req, res);
    expect(res.json).toHaveBeenCalledWith({
      data: "/home/admin",
    });
  });
});

describe("xpathControllerTernary", () => {
  it("should return the xpath expression with default concatenated username if use_default is true", () => {
    const req = { query: { use_default: "true", username: "admin" } };
    const res = { json: jest.fn() };

    xpathControllerTernary(req, res);
    expect(res.json).toHaveBeenCalledWith({
      data: "",
    });
  });

  it("should return the xpath expression with original username if use_default is not true", () => {
    const req = { query: { username: "admin" } };
    const res = { json: jest.fn() };

    xpathControllerTernary(req, res);
    expect(res.json).toHaveBeenCalledWith({
      data: "/home/admin",
    });
  });
});

describe("xpathControllerClass", () => {
  it("should return the xpath expression using a class", () => {
    const req = { query: { username: "admin" } };
    const res = { json: jest.fn() };

    xpathControllerClass(req, res);
    expect(res.json).toHaveBeenCalledWith({
      data: "/home/admin",
    });
  });
});

describe("xpathControllerClassState", () => {
  it("should return the xpath expression using a class with state", () => {
    const req = { query: { username: "admin" } };
    const res = { json: jest.fn() };

    xpathControllerClassState(req, res);
    expect(res.json).toHaveBeenCalledWith({
      data: "/home/admin",
    });
  });
});

describe("xpathControllerClassStatic", () => {
  it("should return the xpath expression using a static class method", () => {
    const req = { query: { username: "admin" } };
    const res = { json: jest.fn() };

    xpathControllerClassStatic(req, res);
    expect(res.json).toHaveBeenCalledWith({
      data: "/home/admin",
    });
  });
});

describe("xpathControllerClassStaticState", () => {
  it("should return the xpath expression using a static class with state", () => {
    const req = { query: { username: "admin" } };
    const res = { json: jest.fn() };

    xpathControllerClassStaticState(req, res);
    expect(res.json).toHaveBeenCalledWith({
      data: "/home/admin",
    });
  });
});
