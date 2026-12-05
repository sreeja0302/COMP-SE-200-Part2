function difference(a, b) {
  if (a == null) {
    return [];
  }

  let ans = [];
  let i = 0;

  for (i = 0; i < a.length; i = i + 1) {
    let itemA = a[i];
    let found = false;
    let j = 0;

    if (b != null) {
      for (j = 0; j < b.length; j = j + 1) {
        let itemB = b[j];
        if (itemA === itemB) {
          found = true;
        }
      }
    }

    if (found == false) {
      ans.push(itemA);
    }
  }

  return ans;
}

module.exports = difference;