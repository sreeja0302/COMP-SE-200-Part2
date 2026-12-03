function last(a) {
  if (a == null) {
    return undefined;
  }

  let len = a.length;
  if (len == 0) {
    return undefined;
  }

  let ans = a[len - 1];
  return ans;
}

module.exports = last;