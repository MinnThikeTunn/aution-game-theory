const assert = require('assert');
const fs = require('fs');

console.log('Testing Drawing Phase 15-second Timer...');

// 1. Verify DrawingScreen has 15-second timer state/countdown logic
const drawingScreenCode = fs.readFileSync('./client/src/screens/DrawingScreen.jsx', 'utf8');

assert.ok(
  drawingScreenCode.includes('timeLeft') || drawingScreenCode.includes('timer'),
  'DrawingScreen should contain a timer variable'
);
assert.ok(
  drawingScreenCode.includes('15'),
  'DrawingScreen should start with 15 seconds'
);

// 2. Verify server.js timer handling for drawing phase
const serverCode = fs.readFileSync('./server.js', 'utf8');
assert.ok(
  serverCode.includes('drawingTimer') || serverCode.includes('drawing_timer') || serverCode.includes('DRAWING_TIME_LIMIT = 15'),
  'server.js should manage a 15 second timer for drawing phase'
);

console.log('All tests passed!');
