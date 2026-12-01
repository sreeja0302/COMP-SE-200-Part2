function isEmpty(x) {
  if (x === null) {
    return true;
  }
  if (x === undefined) {
    return true;
  }
  if (typeof x === "boolean") {
    return true;
  }
  if (typeof x === "number") {
    return true;
  }
  if (Array.isArray(x)) {
    if (x.length === 0) {
      return true;
    }
    return false;
  }
  if (typeof x === "string") {
    if (x.length === 0) {
      return true;
    }
    return false;
  }
  if (typeof x === "object") {
    let keys = Object.keys(x);
    if (keys.length === 0) {
      return true;
    }
    return false;
  }
  return true;
}

module.exports = isEmpty;