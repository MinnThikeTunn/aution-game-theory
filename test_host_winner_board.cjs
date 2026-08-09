const fs = require('fs');
const path = require('path');
const assert = require('assert');

// Test 1: Verify HostScreen.jsx handles `game_over` socket payload with `data.scores` or `data.results`
console.log('--- RUNNING RED TEST: HostScreen Winner Board Integration ---');

const hostScreenPath = path.join(__dirname, 'client', 'src', 'screens', 'HostScreen.jsx');
const hostScreenContent = fs.readFileSync(hostScreenPath, 'utf8');

// Assert 1: HostScreen must capture `scores` or `results` payload in `game_over` socket event handler
const capturesGameOverData = /socket\.on\(\s*['"]game_over['"]\s*,\s*\(\s*data\s*\)\s*=>/m.test(hostScreenContent);
assert.strictEqual(capturesGameOverData, true, 'FAIL RED: HostScreen.jsx does not accept (data) parameter in socket.on("game_over") listener');

// Assert 2: HostScreen must store finalScores state
const hasFinalScoresState = /finalScores|scores/i.test(hostScreenContent);
assert.strictEqual(hasFinalScoresState, true, 'FAIL RED: HostScreen.jsx does not maintain state for final scores');

// Assert 3: HostScreen must render FinalResultsScreen or winner board standings when gameState === 'GAMEOVER'
const rendersWinnerBoard = /FinalResultsScreen|Auction Closed|Final Standings/i.test(hostScreenContent);
assert.strictEqual(rendersWinnerBoard, true, 'FAIL RED: HostScreen.jsx does not render Winner Board / FinalResultsScreen when gameState === "GAMEOVER"');

console.log('ALL TESTS PASSED!');
