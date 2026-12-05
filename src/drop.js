function drop(a, n) {
  if (a == null) {
    return [];
  }

  let skip = n;
  if (skip == undefined) {
    skip = 1;
  }

  if (skip < 0) {
    skip = 0;
  }

  let ans = [];
  let i = skip;

  while (i < a.length) {
    ans.push(a[i]);
    i = i + 1;
  }

  return ans;
}

module.exports = drop;