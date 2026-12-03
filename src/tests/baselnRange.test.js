const baselnRange = require("../baselnRange");

test("t28", function () {
  let ans = baselnRange(3, 2, 4);
  expect(ans).toBe(true);
});

test("t29", function () {
  let ans = baselnRange(4, 8, 2);
  expect(ans).toBe(true);
});

test("t30", function () {
  let ans = baselnRange(2, 2, 4);
  expect(ans).toBe(true);
});

test("t31", function () {
  let ans = baselnRange(4, 2, 4);
  expect(ans).toBe(false);
});

test("t32", function () {
  let ans = baselnRange(10, 2, 4);
  expect(ans).toBe(false);
});
