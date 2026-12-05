function first(a) {
  if (a == null) {
    return undefined;
  }

  if (a.length == 0) {
    return undefined;
  }

  let ans = a[0];
  return ans;
}

module.exports = first;