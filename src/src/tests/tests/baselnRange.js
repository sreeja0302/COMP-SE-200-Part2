function baselnRange(num, start, end) {
  if (typeof num !== "number") {
    return false;
  }
  if (Number.isNaN(num)) {
    return false;
  }

  let low = start;
  let high = end;

  if (low > high) {
    let temp = low;
    low = high;
    high = temp;
  }

  if (num >= low && num < high) {
    return true;
  } else {
    return false;
  }
}

module.exports = baselnRange;
