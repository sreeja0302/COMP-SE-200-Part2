const last = require("../last");

test("t1", function () {
  let ans = last([10, 20, 30]);
  expect(ans).toBe(30);
});

test("t2", function () {
  let ans = last(["a", "b", "c"]);
  expect(ans).toBe("c");
});

test("t3", function () {
  let ans = last([]);
  expect(ans).toBe(undefined);
});

test("t4", function () {
  let ans = last(null);
  expect(ans).toBe(undefined);
});