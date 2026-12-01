function defaultTo(a, b) {
  let c = a;
  let d = b;

  if (c === null) {
    let e = d;
    return e;
  }

  if (c === undefined) {
    let e = d;
    return e;
  }

  let t = typeof c;
  if (t === "number") {
    let n = Number.isNaN(c);
    if (n === true) {
      let e = d;
      return e;
    }
  }

  return c;
}

module.exports = defaultTo;