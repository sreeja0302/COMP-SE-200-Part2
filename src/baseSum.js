function baseSum(arr, fn) {
  if (!Array.isArray(arr)) {
    return 0;
  }
  if (arr.length === 0) {
    return 0;
  }

  let sum = 0;
  let hasNum = false;

  for (let i = 0; i < arr.length; i = i + 1) {
    let val;
    if (typeof fn === "function") {
      val = fn(arr[i]);
    } else {
      val = arr[i];
    }

    if (typeof val === "number") {
      if (!Number.isNaN(val)) {
        sum = sum + val;
        hasNum = true;
      }
    }
  }

  if (hasNum === false) {
    return undefined;
  }

  return sum;
}

module.exports = baseSum