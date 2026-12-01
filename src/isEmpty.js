function isEmpty(val) {
  if (val === null || val === undefined) {
    return true;
  }

  if (typeof val === "boolean" || typeof val === "number") {
    return true;
  }

  if (Array.isArray(val) || typeof val === "string") {
    if (val.length === 0) {
      return true;
    } else {
      return false;
    }
  }

  if (typeof val === "object") {
    for (let key in val) {
      return false;
    }
    return true;
  }

  return true;
}

module.exports = isEmpty;