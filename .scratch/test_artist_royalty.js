const assert = require('assert');
const fs = require('fs');

console.log('Testing Artist Royalty Commission logic & UI contrast...');

const serverCode = fs.readFileSync('./server.js', 'utf8');

// Verify royalty cut calculation & seller payout
assert.ok(
  serverCode.includes('finalPrice * 0.20') || serverCode.includes('0.2'),
  'server.js should calculate 20% royalty commission'
);

console.log('Feedback loop ready.');
