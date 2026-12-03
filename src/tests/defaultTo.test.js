const defaultTo = require("../defaultTo");

test("t48", function () {
  let x = 1;
  let y = 10;
  let z = defaultTo(x, y);
  expect(z).toBe(1);
});

test("t49", function () {
  let x = undefined;
  let y = 10;
  let z = defaultTo(x, y);
  expect(z).toBe(10);
});

test("t50", function () {
  let x = null;
  let y = 10;
  let z = defaultTo(x, y);
  expect(z).toBe(10);
});

test("t51", function () {
  let x = NaN;
  let y = 10;
  let z = defaultTo(x, y);
  expect(z).toBe(10);
});