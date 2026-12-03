function chunk(a, n) {
  if (a == null) {
    return [];
  }

  let len = a.length;
  if (len == 0) {
    return [];
  }

  let s = n;
  if (s == undefined) {
    s = 1;
  }

  if (s < 1) {
    return [];
  }

  let ans = [];
  let i = 0;

  while (i < len) {
    let temp = [];
    let j = 0;
    while (j < s && i < len) {
      temp.push(a[i]);
      i = i + 1;
      j = j + 1;
    }
    ans.push(temp);
  }

  return ans;
}

module.exports = chunk;