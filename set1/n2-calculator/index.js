// Name: Capinpin, Patricia R.
// Section: IV-BSIT-A
// Activity: N2 - Modular Calculator
// Date: November 18, 2026

// Usage: node index.js <add|subtract|multiply|divide|average> <number1> <number2>
const os = require('os');                          // built-in module
const operations = require('./operations');        // my own module
const { formatResult } = require('./formatter');   // my own module

// node index.js add 12 8  ->  argv[2]='add', argv[3]='12', argv[4]='8'
const operation = process.argv[2];
const a = Number(process.argv[3]);
const b = Number(process.argv[4]);

console.log('Run by: Capinpin, Patricia R. on', os.platform());

const validOperations = ['add', 'subtract', 'multiply', 'divide', 'average'];

if (!validOperations.includes(operation)) {
  console.log('Error: unknown operation. Use add, subtract, multiply, divide, or average.');
} else if (isNaN(a) || isNaN(b)) {
  console.log('Error: please enter two numbers. Example: node index.js add 12 8');
} else if (operation === 'divide' && b === 0) {
  console.log('Error: you cannot divide by zero.');
} else {
  const result = operations[operation](a, b);
  console.log(formatResult(operation, a, b, result));
}
