function compact(arr) {
  if (!arr) {
    return [];
  }

  let result = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i]) {
      result.push(arr[i]);
    }
  }

  return result;
}

module.exports = compact;