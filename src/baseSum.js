function baseSum(arr, fn) {
  if (!Array.isArray(arr) || arr.length === 0) {
    return 0;
  }

  let sum = 0;
  let hasNum = false;

  for (let i = 0; i < arr.length; i++) {
    let val = typeof fn === "function" ? fn(arr[i]) : arr[i];

    if (typeof val === "number" && !Number.isNaN(val)) {
      sum += val;
      hasNum = true;
    }
  }

  return hasNum ? sum : undefined;
}

module.exports = baseSum;