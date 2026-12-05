const drop = require("../drop");

test("t1", function () {
  let ans = drop([1, 2, 3], 1);
  expect(ans).toEqual([2, 3]);
});

test("t2", function () {
  let ans = drop([1, 2, 3], 2);
  expect(ans).toEqual([3]);
});

test("t3", function () {
  let ans = drop([1, 2, 3], 5);
  expect(ans).toEqual([]);
});

test("t4", function () {
  let ans = drop([1, 2, 3]);
  expect(ans).toEqual([2, 3]);
});

test("t5", function () {
  let ans = drop([1, 2, 3], 0);
  expect(ans).toEqual([1, 2, 3]);
});