const difference = require("../difference");

test("t1", function () {
  let ans = difference([2, 1], [2, 3]);
  expect(ans).toEqual([1]);
});

test("t2", function () {
  let ans = difference([1, 2, 3, 4], [2, 4]);
  expect(ans).toEqual([1, 3]);
});

test("t3", function () {
  let ans = difference([1, 2, 3], []);
  expect(ans).toEqual([1, 2, 3]);
});

test("t4", function () {
  let ans = difference([], [1, 2]);
  expect(ans).toEqual([]);
});