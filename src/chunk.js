function chunk(a, n) {
  if (!a || a.length === 0) {
    return [];
  }

  let size = n === undefined ? 1 : n;
  if (size < 1) {
    return [];
  }

  let result = [];
  for (let i = 0; i < a.length; i += size) {
    let part = [];
    for (let j = i; j < i + size && j < a.length; j++) {
      part.push(a[j]);
    }
    result.push(part);
  }

  return result;
}

module.exports = chunk;