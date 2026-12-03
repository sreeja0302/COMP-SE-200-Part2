const isEmpty = require("../isEmpty");

test("t38", function () {
  let r = isEmpty(null);
  expect(r).toBe(true);
});

test("t39", function () {
  let r = isEmpty(true);
  expect(r).toBe(true);
});

test("t40", function () {
  let r = isEmpty(1);
  expect(r).toBe(true);
});

test("t41", function () {
  let r = isEmpty([1, 2, 3]);
  expect(r).toBe(false);
});

test("t42", function () {
  let r = isEmpty("abc");
  expect(r).toBe(false);
});

test("t43", function () {
  let r = isEmpty({ a: 1 });
  expect(r).toBe(false);
});