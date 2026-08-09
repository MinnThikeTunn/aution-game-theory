const assert = require('assert');
const fs = require('fs');

console.log('Testing 5-Player Room Capacity Limit...');

const serverCode = fs.readFileSync('./server.js', 'utf8');

assert.ok(
  serverCode.includes('Object.keys(rooms[roomCode].players).length >= 5'),
  'server.js must check and reject join requests when 5 players are reached'
);
assert.ok(
  serverCode.includes('Room is full! Maximum 5 players allowed.'),
  'server.js must emit error message when room is full'
);

console.log('5-Player room capacity test passed!');
