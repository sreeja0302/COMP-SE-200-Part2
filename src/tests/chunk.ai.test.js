const chunk = require("../chunk");

describe("AI-generated tests for chunk", () => {
  test("splits array evenly into specified size", () => {
    expect(chunk([1, 2, 3, 4, 5, 6], 2)).toEqual([[1, 2], [3, 4], [5, 6]]);
  });

  test("handles remainder elements in final chunk", () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
  });

  test("defaults chunk size to 1 when omitted", () => {
    expect(chunk(["x", "y"])).toEqual([["x"], ["y"]]);
  });

  test("returns empty array for null, undefined, empty array, or non-positive size", () => {
    expect(chunk(null, 2)).toEqual([]);
    expect(chunk(undefined, 2)).toEqual([]);
    expect(chunk([], 3)).toEqual([]);
    expect(chunk([1, 2], 0)).toEqual([]);
    expect(chunk([1, 2], -1)).toEqual([]);
  });
});