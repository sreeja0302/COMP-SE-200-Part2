const baseSum = require("../baseSum");

function sameVal(v) {
  return v;
}

function getPrice(item) {
  return item.price;
}

function getTotal(item) {
  return item.price * item.qty;
}

test("t18", function () {
  let nums = [1, 1];
  let ans = baseSum(nums, sameVal);
  expect(ans).toBe(2);
});

test("t19", function () {
  let nums = [-1, -1];
  let ans = baseSum(nums, sameVal);
  expect(ans).toBe(-2);
});

test("t20", function () {
  let nums = [0, 0];
  let ans = baseSum(nums, sameVal);
  expect(ans).toBe(0);
});

test("t21", function () {
  let nums = [5];
  let ans = baseSum(nums, sameVal);
  expect(ans).toBe(5);
});

test("t22", function () {
  let items = [
    { name: "banana", price: 50 },
    { name: "orange", price: 3 }
  ];
  let ans = baseSum(items, getPrice);
  expect(ans).toBe(53);
});

test("t23", function () {
  let items = [{ name: "banana", price: 50 }];
  let ans = baseSum(items, getPrice);
  expect(ans).toBe(50);
});

test("t24", function () {
  let items = [
    { name: "banana", price: 50 },
    { name: "salmon" },
    { name: "orange", price: 3 }
  ];
  let ans = baseSum(items, getPrice);
  expect(ans).toBe(53);
});

test("t25", function () {
  let items = [
    { name: "banana" },
    { name: "salmon" },
    { name: "orange" }
  ];
  let ans = baseSum(items, getPrice);
  expect(ans).toBe(undefined);
});

test("t26", function () {
  let items = [
    { name: "banana", price: 5, qty: 10 },
    { name: "salmon", price: 12, qty: 10 }
  ];
  let ans = baseSum(items, getTotal);
  expect(ans).toBe(170);
});

test("t27", function () {
  let items = [
    { name: "banana", price: 5, qty: 10 },
    { name: "salmon", price: 2, qty: 10 }
  ];
  let ans = baseSum(items, getTotal);
  expect(ans).toBe(70);
});