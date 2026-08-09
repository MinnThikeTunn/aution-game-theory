const assert = require('assert');
const fs = require('fs');

console.log('Testing Bid Sync state initialization...');

const clientCode = fs.readFileSync('./client/src/screens/AuctionScreen.jsx', 'utf8');

assert.ok(
  clientCode.includes('setCurrentBid(') && clientCode.includes('auctionData?.currentBid'),
  'AuctionScreen must sync currentBid state with auctionData prop when new lot starts'
);

assert.ok(
  clientCode.includes('setHighestBidder(') && clientCode.includes('auctionData?.highestBidder'),
  'AuctionScreen must sync highestBidder state with auctionData prop when new lot starts'
);

console.log('Feedback test passed.');
