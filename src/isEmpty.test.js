const isEmpty = require("./isEmpty");

test("t38", function () {
  let ans = isEmpty(null);
  expect(ans).toBe(true);
});

test("t39", function () {
  let ans = isEmpty(true);
  expect(ans).toBe(true);
});

test("t40", function () {
  let ans = isEmpty(1);
  expect(ans).toBe(true);
});

test("t41", function () {
  let arr = [1, 2, 3];
  let ans = isEmpty(arr);
  expect(ans).toBe(false);
});

test("t42", function () {
  let str = "abc";
  let ans = isEmpty(str);
  expect(ans).toBe(false);
});

test("t43", function () {
  let obj = { a: 1 };
  let ans = isEmpty(obj);
  expect(ans).toBe(false);
});