function baselnRange(num, start, end) {
  if (typeof num !== "number" || Number.isNaN(num)) {
    return false;
  }

  let low = start;
  let high = end;

  if (low > high) {
    let temp = low;
    low = high;
    high = temp;
  }

  return num >= low && num < high;
}

module.exports = baselnRange;