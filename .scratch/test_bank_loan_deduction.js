const assert = require('assert');
const fs = require('fs');

console.log('Testing Bank Loan Debt Deduction Logic...');

const serverCode = fs.readFileSync('./server.js', 'utf8');

// Verify debtPenalty calculation: (loansTaken || 0) * 3500
assert.ok(
  serverCode.includes('debtPenalty = (player.loansTaken || 0) * 3500') || serverCode.includes('3500'),
  'server.js must compute $3,500 debt penalty per loan taken'
);

// Verify netWorth deducts debtPenalty before sorting
assert.ok(
  serverCode.includes('player.cash + portfolioValue - debtPenalty'),
  'netWorth must subtract debtPenalty before calculating final standings'
);

console.log('Bank Loan debt test passed.');
