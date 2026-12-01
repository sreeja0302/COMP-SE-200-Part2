function createRound(a) {
  return function (b, c) {
    let d = Number(b);
    if (Number.isNaN(d)) {
      return NaN;
    }
    if (c === undefined) {
      return Math[a](d);
    } else {
      let e = Math.pow(10, c);
      return Math[a](d * e) / e;
    }
  };
}

module.exports = createRound;