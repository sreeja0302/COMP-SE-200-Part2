const first = require("../first");

test("t1", function () {
  let ans = first([10, 20, 30]);
  expect(ans).toBe(10);
});

test("t2", function () {
  let ans = first(["a", "b", "c"]);
  expect(ans).toBe("a");
});

test("t3", function () {
  let ans = first([]);
  expect(ans).toBe(undefined);
});

test("t4", function () {
  let ans = first(null);
  expect(ans).toBe(undefined);
});