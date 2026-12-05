const isEmpty = require("../isEmpty");

describe("AI-generated tests for isEmpty", () => {
  test("returns true for null, undefined, booleans, and numbers", () => {
    expect(isEmpty(null)).toBe(true);
    expect(isEmpty(undefined)).toBe(true);
    expect(isEmpty(true)).toBe(true);
    expect(isEmpty(false)).toBe(true);
    expect(isEmpty(0)).toBe(true);
    expect(isEmpty(42)).toBe(true);
  });

  test("checks emptiness of arrays and strings", () => {
    expect(isEmpty([])).toBe(true);
    expect(isEmpty("")).toBe(true);
    expect(isEmpty([1, 2])).toBe(false);
    expect(isEmpty("abc")).toBe(false);
  });

  test("checks emptiness of plain objects, Maps, and Sets", () => {
    expect(isEmpty({})).toBe(true);
    expect(isEmpty({ a: 1 })).toBe(false);
    expect(isEmpty(new Map())).toBe(true);
    expect(isEmpty(new Set())).toBe(true);
  });
});