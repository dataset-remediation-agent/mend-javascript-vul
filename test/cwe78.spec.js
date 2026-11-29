import { commandController } from "../src/cwe78/cwe78-1.js";
import { commandControllerBranching } from "../src/cwe78/cwe78-2.js";
import { commandControllerConcat } from "../src/cwe78/cwe78-3.js";
import { commandControllerSubstring } from "../src/cwe78/cwe78-4.js";
import { commandControllerCallChain } from "../src/cwe78/cwe78-5.js";
import { commandControllerInplaceConcat } from "../src/cwe78/cwe78-6.js";
import { commandControllerTernary } from "../src/cwe78/cwe78-7.js";
import { commandControllerClass } from "../src/cwe78/cwe78-8.js";
import { commandControllerClassState } from "../src/cwe78/cwe78-9.js";
import { commandControllerClassStatic } from "../src/cwe78/cwe78-10.js";
import { commandControllerClassStaticState } from "../src/cwe78/cwe78-11.js";

jest.mock("child_process", () => ({
  exec: jest.fn(),
  execFile: jest.fn(),
}));

const { exec } = require("child_process");
const { execFile } = require("child_process");

describe("CWE-78 Tests", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should execute the action in commandController", () => {
    const req = { body: { action: "ls" } };
    const res = {
      send: jest.fn(),
      status: jest.fn(function (code) {
        this.statusCode = code; // Optionally store status code
        return this; // Enable chaining
      }),
    };

    commandController(req, res);

    expect(res.send).toHaveBeenCalledWith("Command executed");
  });

  it("should execute the correct action in commandControllerBranching", () => {
    const req1 = { body: { useDefault: "true" } };
    const req2 = { body: { action: "pwd" } };
    const res = {
      send: jest.fn(),
      status: jest.fn(function (code) {
        this.statusCode = code; // Optionally store status code
        return this; // Enable chaining
      }),
    };

    commandControllerBranching(req1, res);
    expect(res.send).toHaveBeenCalledWith("Command executed");

    commandControllerBranching(req2, res);
    expect(res.send).toHaveBeenCalledWith("Command executed");
  });

  it("should execute concatenated action in commandControllerConcat", () => {
    const req = { body: { action: "ls" } };
    const res = {
      send: jest.fn(),
      status: jest.fn(function (code) {
        this.statusCode = code; // Optionally store status code
        return this; // Enable chaining
      }),
    };

    commandControllerConcat(req, res);

    expect(res.send).toHaveBeenCalledWith("Command executed");
  });

  describe("commandControllerSubstring", () => {
    it("should execute substringed action", () => {
      const req = { body: { action: "prefix_ls_suffix" } };
      const res = {
        send: jest.fn(),
        status: jest.fn(function (code) {
          this.statusCode = code; // Optionally store status code
          return this; // Enable chaining
        }),
      };

      commandControllerSubstring(req, res);

      expect(res.send).toHaveBeenCalledWith("Command executed");
    });
  });

  it("should execute action using call chain in commandControllerCallChain", () => {
    const req = { body: { action: "pwd" } };
    const res = {
      send: jest.fn(),
      status: jest.fn(function (code) {
        this.statusCode = code; // Optionally store status code
        return this; // Enable chaining
      }),
    };

    commandControllerCallChain(req, res);

    expect(res.send).toHaveBeenCalledWith("Command executed");
  });

  it("should execute in-place concatenated action in commandControllerInplaceConcat", () => {
    const req = { body: { action: "ls" } };
    const res = {
      send: jest.fn(),
      status: jest.fn(function (code) {
        this.statusCode = code; // Optionally store status code
        return this; // Enable chaining
      }),
    };

    commandControllerInplaceConcat(req, res);

    expect(res.send).toHaveBeenCalledWith("Command executed");
  });

  it("should execute the correct action in commandControllerTernary", () => {
    const req1 = { body: { action: "ls", useSecure: "true" } };
    const req2 = { body: { action: "ls" } };
    const res = {
      send: jest.fn(),
      status: jest.fn(function (code) {
        this.statusCode = code; // Optionally store status code
        return this; // Enable chaining
      }),
    };

    commandControllerTernary(req1, res);
    expect(res.send).toHaveBeenCalledWith("Command executed");

    commandControllerTernary(req2, res);
    expect(res.send).toHaveBeenCalledWith("Command executed");
  });

  it("should execute action using a class in commandControllerClass", () => {
    const req = { body: { action: "ls" } };
    const res = {
      send: jest.fn(),
      status: jest.fn(function (code) {
        this.statusCode = code; // Optionally store status code
        return this; // Enable chaining
      }),
    };

    commandControllerClass(req, res);

    expect(res.send).toHaveBeenCalledWith("Command executed");
  });

  it("should execute action using a class with state in commandControllerClassState", () => {
    const req = { body: { action: "pwd" } };
    const res = {
      send: jest.fn(),
      status: jest.fn(function (code) {
        this.statusCode = code; // Optionally store status code
        return this; // Enable chaining
      }),
    };

    commandControllerClassState(req, res);

    expect(res.send).toHaveBeenCalledWith("Command executed");
  });

  it("should execute action using a static class method in commandControllerClassStatic", () => {
    const req = { body: { action: "ls" } };
    const res = {
      send: jest.fn(),
      status: jest.fn(function (code) {
        this.statusCode = code; // Optionally store status code
        return this; // Enable chaining
      }),
    };

    commandControllerClassStatic(req, res);

    expect(res.send).toHaveBeenCalledWith("Command executed");
  });

  it("should execute action using a static class with state in commandControllerClassStaticState", () => {
    const req = { body: { action: "pwd" } };
    const res = {
      send: jest.fn(),
      status: jest.fn(function (code) {
        this.statusCode = code; // Optionally store status code
        return this; // Enable chaining
      }),
    };

    commandControllerClassStaticState(req, res);

    expect(res.send).toHaveBeenCalledWith("Command executed");
  });
});
