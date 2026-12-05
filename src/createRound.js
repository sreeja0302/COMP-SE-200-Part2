function applyMathRule(ruleName, val) {
  if (ruleName === "round") return Math.round(val);
  if (ruleName === "floor") return Math.floor(val);
  if (ruleName === "ceil") return Math.ceil(val);
  return val;
}

function createRound(methodName) {
  return function (num, precision) {
    let converted = Number(num);
    if (Number.isNaN(converted)) {
      return NaN;
    }

    if (precision === undefined) {
      return applyMathRule(methodName, converted);
    }

    let factor = Math.pow(10, precision);
    return applyMathRule(methodName, converted * factor) / factor;
  };
}

module.exports = createRound;