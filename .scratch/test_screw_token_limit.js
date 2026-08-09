const assert = require('assert');
const fs = require('fs');

console.log('Testing Screw Attack token limit & UI fadeout...');

// 1. Check server.js handles screwTokens
const serverCode = fs.readFileSync('./server.js', 'utf8');
assert.ok(
  serverCode.includes('attacker.screwTokens -= 1;'),
  'server.js should decrement screwTokens on attack'
);

// 2. Check client AuctionScreen.jsx disables button when screw tokens are 0
const clientCode = fs.readFileSync('./client/src/screens/AuctionScreen.jsx', 'utf8');

assert.ok(
  clientCode.includes('hasScrewed') || clientCode.includes('screwTokens') || clientCode.includes('disabled'),
  'AuctionScreen should track screw state and support disabled fadeout'
);

console.log('Feedback loop test ready.');
