import { untrustedData } from "../src/cwe502/cwe502_1";
import { untrustedDataBranching } from "../src/cwe502/cwe502_2";
import { untrustedDataConcat } from "../src/cwe502/cwe502_3";
import { untrustedDataSubstring } from "../src/cwe502/cwe502_4";
import { untrustedDataCallChain } from "../src/cwe502/cwe502_5";
import { untrustedDataInplaceConcat } from "../src/cwe502/cwe502_6";
import { untrustedDataTernary } from "../src/cwe502/cwe502_7";
import { untrustedDataClass } from "../src/cwe502/cwe502_8";
import { untrustedDataClassState } from "../src/cwe502/cwe502_9";
import { untrustedDataClassStatic } from "../src/cwe502/cwe502_10";
import { untrustedDataClassStaticState } from "../src/cwe502/cwe502_11";


jest.mock("js-yaml", () => ({
  load: jest.fn((data, options) => ({ deserialized: data })),
}));

describe("untrustedData", () => {
  it("should return deserialized data", () => {
    const req = { query: { data: "mocked_input" } };
    const res = { json: jest.fn() };

    untrustedData(req, res);

    expect(res.json).toHaveBeenCalledWith({
      data: { deserialized: "mocked_input" },
    });
  });
});

describe("untrustedDataBranching", () => {
  it("should return default deserialized data if use_default is true", () => {
    const req = { query: { use_default: "true" } };
    const res = { json: jest.fn() };

    untrustedDataBranching(req, res);

    expect(res.json).toHaveBeenCalledWith({
      data: { deserialized: "default: value" },
    });
  });
});

describe("untrustedDataConcat", () => {
  it("should return concatenated and deserialized data", () => {
    const req = { query: { data: "mocked_input" } };
    const res = { json: jest.fn() };

    untrustedDataConcat(req, res);

    expect(res.json).toHaveBeenCalledWith({
      data: { deserialized: "mocked_input extra_data" },
    });
  });
});

describe("untrustedDataSubstring", () => {
  it("should return substringed and deserialized data", () => {
    const req = { query: { data: "prefix_mocked_suffix" } };
    const res = { json: jest.fn() };

    untrustedDataSubstring(req, res);

    expect(res.json).toHaveBeenCalledWith({ data: { deserialized: "mocked" } });
  });
});

describe("untrustedDataCallChain", () => {
  it("should return deserialized data using call chain", () => {
    const req = { query: { data: "mocked_input" } };
    const res = { json: jest.fn() };

    untrustedDataCallChain(req, res);

    expect(res.json).toHaveBeenCalledWith({
      data: { deserialized: "mocked_input" },
    });
  });
});

describe("untrustedDataInplaceConcat", () => {
  it("should return in-place concatenated and deserialized data", () => {
    const req = { query: { data: "mocked_input" } };
    const res = { json: jest.fn() };

    untrustedDataInplaceConcat(req, res);

    expect(res.json).toHaveBeenCalledWith({
      data: { deserialized: "mocked_input_extra" },
    });
  });
});

describe("untrustedDataTernary", () => {
  it("should return default concatenated data if use_default is true", () => {
    const req = { query: { use_default: "true", data: "mocked_input" } };
    const res = { json: jest.fn() };

    untrustedDataTernary(req, res);

    expect(res.json).toHaveBeenCalledWith({
      data: { deserialized: "mocked_input_default" },
    });
  });

  it("should return original deserialized data if use_default is not true", () => {
    const req = { query: { data: "mocked_input" } };
    const res = { json: jest.fn() };

    untrustedDataTernary(req, res);

    expect(res.json).toHaveBeenCalledWith({
      data: { deserialized: "mocked_input" },
    });
  });
});

describe("untrustedDataClass", () => {
  it("should return deserialized data using a class", () => {
    const req = { query: { data: "mocked_input" } };
    const res = { json: jest.fn() };

    untrustedDataClass(req, res);

    expect(res.json).toHaveBeenCalledWith({
      data: { deserialized: "mocked_input" },
    });
  });
});

describe("untrustedDataClassState", () => {
  it("should return deserialized data using a class with state", () => {
    const req = { query: { data: "mocked_input" } };
    const res = { json: jest.fn() };

    untrustedDataClassState(req, res);

    expect(res.json).toHaveBeenCalledWith({
      data: { deserialized: "mocked_input" },
    });
  });
});

describe("untrustedDataClassStatic", () => {
  it("should return deserialized data using a static class method", () => {
    const req = { query: { data: "mocked_input" } };
    const res = { json: jest.fn() };

    untrustedDataClassStatic(req, res);

    expect(res.json).toHaveBeenCalledWith({
      data: { deserialized: "mocked_input" },
    });
  });
});

describe("untrustedDataClassStaticState", () => {
  it("should return deserialized data using a static class with state", () => {
    const req = { query: { data: "mocked_input" } };
    const res = { json: jest.fn() };

    untrustedDataClassStaticState(req, res);

    expect(res.json).toHaveBeenCalledWith({
      data: { deserialized: "mocked_input" },
    });
  });
});
