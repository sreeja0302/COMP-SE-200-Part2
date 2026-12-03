const createRound = require("../createRound");

test("t44", function () {
  let fn = createRound("round");
  let num = 4.006;
  let ans = fn(num);
  expect(ans).toBe(4);
});

test("t45", function () {
  let fn = createRound("round");
  let num = 4.006;
  let dec = 2;
  let ans = fn(num, dec);
  expect(ans).toBe(4.01);
});

test("t46", function () {
  let fn = createRound("floor");
  let num = 4.006;
  let ans = fn(num);
  expect(ans).toBe(4);
});

test("t47", function () {
  let fn = createRound("ceil");
  let num = 4.006;
  let dec = 2;
  let ans = fn(num, dec);
  expect(ans).toBe(4.01);
});