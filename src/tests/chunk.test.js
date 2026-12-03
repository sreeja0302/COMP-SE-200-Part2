const chunk = require("../chunk");

test("t1", function () {
  let ans = chunk(["a", "b", "c", "d"], 2);
  expect(ans).toEqual([["a", "b"], ["c", "d"]]);
});

test("t2", function () {
  let ans = chunk(["a", "b", "c", "d"], 3);
  expect(ans).toEqual([["a", "b", "c"], ["d"]]);
});

test("t3", function () {
  let ans = chunk([1, 2, 3]);
  expect(ans).toEqual([[1], [2], [3]]);
});

test("t4", function () {
  let ans = chunk([], 2);
  expect(ans).toEqual([]);
});

test("t5", function () {
  let ans = chunk([1, 2, 3], 0);
  expect(ans).toEqual([]);
});