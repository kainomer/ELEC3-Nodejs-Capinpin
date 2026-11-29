// Name: Capinpin, Patricia R.
// Section: IV-BSIT-A
// Activity: N2 - formatter module
// Date: November 18, 2026

// makes the result look nice, for example: 12 + 8 = 20
function formatResult(operation, a, b, result) {
  const symbols = { add: '+', subtract: '-', multiply: '*', divide: '/' };

  if (operation === 'average') {
    return `Average of ${a} and ${b} = ${result}`;
  }
  return `${a} ${symbols[operation]} ${b} = ${result}`;
}

module.exports = { formatResult };
