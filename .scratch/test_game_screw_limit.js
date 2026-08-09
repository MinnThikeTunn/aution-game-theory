const assert = require('assert');
const fs = require('fs');

console.log('Testing 1 Screw Attack per entire game session...');

const serverCode = fs.readFileSync('./server.js', 'utf8');

// 1. Verify screwTokens is initialized to 1 at start of game
assert.ok(
  serverCode.includes('screwTokens: 1') || serverCode.includes('screwTokens = 1'),
  'server.js should grant 1 Screw token per player at game start'
);

// 2. Verify startAuctionRound does NOT reset screwTokens to 1 on every lot
const isResetPerRound = serverCode.includes('room.players[playerId].screwTokens = 1; // Reset 1 Screw Token per auction round');
assert.strictEqual(
  isResetPerRound,
  false,
  'server.js must NOT reset screwTokens on every lot round'
);

console.log('Feedback test ready.');
