const chunk = require("../chunk");

test("splits into pairs", function () {
  const result = chunk(["a", "b", "c", "d"], 2);
  expect(result).toEqual([["a", "b"], ["c", "d"]]);
});

test("remainder chunk", () => {
  expect(chunk(["a", "b", "c", "d"], 3)).toEqual([["a", "b", "c"], ["d"]]);
});

test("default size", function () {
  let ans = chunk([1, 2, 3]);
  expect(ans).toEqual([[1], [2], [3]]);
});

test("empty array", function () {
  expect(chunk([], 2)).toEqual([]);
});

test("size zero", () => {
  expect(chunk([1, 2, 3], 0)).toEqual([]);
});