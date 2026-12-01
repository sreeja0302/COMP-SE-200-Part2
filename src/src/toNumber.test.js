const toNumber = require("../src/toNumber");

test("t1", function () {
  let ans = toNumber(5);
  expect(ans).toBe(5);
});

test("t2", function () {
  let ans = toNumber(-5);
  expect(ans).toBe(-5);
});

test("t3", function () {
  let ans = toNumber(0);
  expect(ans).toBe(0);
});

test("t4", function () {
  let ans = toNumber(5.5);
  expect(ans).toBe(5.5);
});

test("t5", function () {
  let ans = toNumber(-5.5);
  expect(ans).toBe(-5.5);
});

test("t6", function () {
  let ans = toNumber(0.0);
  expect(ans).toBe(0.0);
});

test("t7", function () {
  let o = {
    valueOf: function () {
      return 5;
    }
  };
  let ans = toNumber(o);
  expect(ans).toBe(5);
});

test("t8", function () {
  let o = {
    valueOf: function () {
      return { result: 5 };
    }
  };
  let ans = toNumber(o);
  expect(ans).toBe("[object Object]");
});

test("t9", function () {
  let ans = toNumber(Symbol("5"));
  expect(Number.isNaN(ans)).toBe(true);
});

test("t10", function () {
  let ans = toNumber(Symbol("5.5"));
  expect(Number.isNaN(ans)).toBe(true);
});

test("t11", function () {
  let ans = toNumber("10");
  expect(ans).toBe(10);
});

test("t12", function () {
  let ans = toNumber("20.5");
  expect(ans).toBe(20.5);
});

test("t13", function () {
  let ans = toNumber("0xFF");
  expect(ans).toBe(255);
});

test("t14", function () {
  let ans = toNumber("0b00000010");
  expect(ans).toBe(2);
});

test("t15", function () {
  let ans = toNumber("Group56 is the best");
  expect(Number.isNaN(ans)).toBe(true);
});

test("t16", function () {
  let ans = toNumber(false);
  expect(ans).toBe(0);
});

test("t17", function () {
  let ans = toNumber(true);
  expect(ans).toBe(1);
});