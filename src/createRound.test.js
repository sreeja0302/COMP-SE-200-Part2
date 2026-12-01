const createRound = require("../src/createRound");

test("t44", function () {
  let a = createRound("round");
  let b = a(4.006);
  expect(b).toBe(4);
});

test("t45", function () {
  let a = createRound("round");
  let b = a(4.006, 2);
  expect(b).toBe(4.01);
});

test("t46", function () {
  let a = createRound("floor");
  let b = a(4.006);
  expect(b).toBe(4);
});

test("t47", function () {
  let a = createRound("ceil");
  let b = a(4.006, 2);
  expect(b).toBe(4.01);
});