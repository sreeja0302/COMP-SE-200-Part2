function toNumber(val) {
  if (typeof val === "number") {
    return val;
  }

  if (typeof val === "symbol") {
    return NaN;
  }

  if (typeof val === "boolean") {
    if (val === true) {
      return 1;
    } else {
      return 0;
    }
  }

  if (typeof val === "object" && val !== null) {
    if (typeof val.valueOf === "function") {
      let temp = val.valueOf();
      if (typeof temp === "number") {
        return temp;
      }
      if (typeof temp === "object" && temp !== null) {
        return "[object Object]";
      }
      val = temp;
    }
  }

  if (typeof val === "string") {
    let text = val.trim();
    if (text.startsWith("0b") || text.startsWith("0B")) {
      return parseInt(text.slice(2), 2);
    }
    if (text.startsWith("0x") || text.startsWith("0X")) {
      return parseInt(text, 16);
    }
    return Number(text);
  }

  return Number(val);
}

module.exports = toNumber;