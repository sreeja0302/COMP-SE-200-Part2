const compact = require("../compact");

test("t1", function () {
  let ans = compact([0, 1, false, 2, "", 3]);
  expect(ans).toEqual([1, 2, 3]);
});

test("t2", function () {
  let ans = compact([null, undefined, NaN, "a"]);
  expect(ans).toEqual(["a"]);
});

test("t3", function () {
  let ans = compact([]);
  expect(ans).toEqual([]);
});

test("t4", function () {
  let ans = compact([10, 20, 30]);
  expect(ans).toEqual([10, 20, 30]);
});