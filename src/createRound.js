function applyMathRule(ruleName, val) {
  if (ruleName === "round") {
    return Math.round(val);
  }
  if (ruleName === "floor") {
    return Math.floor(val);
  }
  if (ruleName === "ceil") {
    return Math.ceil(val);
  }
  return val;
}

function createRound(methodName) {
  function rounder(num, precision) {
    let converted = Number(num);
    if (Number.isNaN(converted)) {
      return NaN;
    }

    if (precision === undefined) {
      let result = applyMathRule(methodName, converted);
      return result;
    }

    let factor = Math.pow(10, precision);
    let multiplied = converted * factor;
    let rounded = applyMathRule(methodName, multiplied);
    let finalValue = rounded / factor;
    return finalValue;
  }

  return rounder;
}

module.exports = createRound;