import { ldapInjection } from "../src/cwe90/cwe90_1";
import { ldapInjectionBranching } from "../src/cwe90/cwe90_2";
import { ldapInjectionConcat } from "../src/cwe90/cwe90_3";
import { ldapInjectionSubstring } from "../src/cwe90/cwe90_4";
import { ldapInjectionCallChain } from "../src/cwe90/cwe90_5";
import { ldapInjectionInplaceConcat } from "../src/cwe90/cwe90_6";
import { ldapInjectionTernary } from "../src/cwe90/cwe90_7";
import { ldapInjectionClass } from "../src/cwe90/cwe90_8";
import { ldapInjectionClassState } from "../src/cwe90/cwe90_9";
import { ldapInjectionClassStatic } from "../src/cwe90/cwe90_10";
import { ldapInjectionClassStaticState } from "../src/cwe90/cwe90_11";

const { __mockSearch } = require("ldapjs");

jest.mock("ldapjs", () => {
  const searchMock = jest.fn();
  return {
    createClient: jest.fn(() => ({
      search: searchMock,
    })),
    __mockSearch: searchMock,
  };
});

describe("LDAP Injection Functions", () => {
  let req, res;

  beforeEach(() => {
    req = { query: {} };
    res = {
      send: jest.fn(),
      status: jest.fn(function (code) {
        this.statusCode = code; // Optionally store status code
        return this; // Enable chaining
      }),
    };
    __mockSearch.mockClear();
  });

  it("should execute ldapInjection without errors", () => {
    req.query = { username: "test_user", cd: "ou=users,dc=example,dc=com" };
    ldapInjection(req, res);
    expect(__mockSearch).toHaveBeenCalledWith("ou=users,dc=example,dc=com", {
      filter: "(uid=test_user)",
      scope: "sub",
    });
  });

  it("should execute ldapInjectionBranching with default branch", () => {
    req.query = { use_default: "true" };
    ldapInjectionBranching(req, res);
    expect(__mockSearch).toHaveBeenCalledWith("ou=default,dc=example,dc=com", {
      filter: "(uid=undefined)",
      scope: "sub",
    });
  });

  it("should execute ldapInjectionConcat with concatenated username", () => {
    req.query = { username: "test_user", cd: "ou=users,dc=example,dc=com" };
    ldapInjectionConcat(req, res);
    expect(__mockSearch).toHaveBeenCalledWith("ou=users,dc=example,dc=com", {
      filter: "(uid=test_user_user)",
      scope: "sub",
    });
  });

  it("should execute ldapInjectionSubstring with modified username", () => {
    req.query = { username: "prefix_test_suffix", cd: "ou=users,dc=example,dc=com" };
    ldapInjectionSubstring(req, res);
    expect(__mockSearch).toHaveBeenCalledWith("ou=users,dc=example,dc=com", {
      filter: "(uid=test)",
      scope: "sub",
    });
  });

  it("should execute ldapInjectionCallChain correctly", () => {
    req.query = { username: "test_user", cd: "ou=users,dc=example,dc=com" };
    ldapInjectionCallChain(req, res);
    expect(__mockSearch).toHaveBeenCalledWith("ou=users,dc=example,dc=com", {
      filter: "(uid=test_user)",
      scope: "sub",
    });
  });

  it("should execute ldapInjectionInplaceConcat correctly", () => {
    req.query = { username: "test_user", cd: "ou=users,dc=example,dc=com" };
    ldapInjectionInplaceConcat(req, res);
    expect(__mockSearch).toHaveBeenCalledWith("ou=users,dc=example,dc=com", {
      filter: "(uid=test_user_user)",
      scope: "sub",
    });
  });

  it("should execute ldapInjectionTernary with use_default true", () => {
    req.query = { use_default: "true", username: "test_user" };
    ldapInjectionTernary(req, res);
    expect(__mockSearch).toHaveBeenCalledWith("ou=default,dc=example,dc=com", {
      filter: "(uid=test_user_user)",
      scope: "sub",
    });
  });

  it("should execute ldapInjectionClass using a class", () => {
    req.query = { username: "test_user", cd: "ou=users,dc=example,dc=com" };
    ldapInjectionClass(req, res);
    expect(__mockSearch).toHaveBeenCalledWith("ou=users,dc=example,dc=com", {
      filter: "(uid=test_user)",
      scope: "sub",
    });
  });

  it("should execute ldapInjectionClassState using a stateful class", () => {
    req.query = { username: "test_user", cd: "ou=users,dc=example,dc=com" };
    ldapInjectionClassState(req, res);
    expect(__mockSearch).toHaveBeenCalledWith("ou=users,dc=example,dc=com", {
      filter: "(uid=test_user)",
      scope: "sub",
    });
  });

  it("should execute ldapInjectionClassStatic using a static class method", () => {
    req.query = { username: "test_user", cd: "ou=users,dc=example,dc=com" };
    ldapInjectionClassStatic(req, res);
    expect(__mockSearch).toHaveBeenCalledWith("ou=users,dc=example,dc=com", {
      filter: "(uid=test_user)",
      scope: "sub",
    });
  });

  it("should execute ldapInjectionClassStaticState using a static class with state", () => {
    req.query = { username: "test_user", cd: "ou=users,dc=example,dc=com" };
    ldapInjectionClassStaticState(req, res);
    expect(__mockSearch).toHaveBeenCalledWith("ou=users,dc=example,dc=com", {
      filter: "(uid=test_user)",
      scope: "sub",
    });
  });
});
