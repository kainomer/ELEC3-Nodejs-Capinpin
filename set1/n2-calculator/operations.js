// Name: Capinpin, Patricia R.
// Section: IV-BSIT-A
// Activity: N2 - operations module
// Date: November 18, 2026

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  return a / b;
}

function average(a, b) {
  return (a + b) / 2;
}

// export so index.js can use them
module.exports = { add, subtract, multiply, divide, average };
