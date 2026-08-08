const test = require('node:test');
const assert = require('node:assert/strict');
const { parseNgrokApiResponse } = require('./ngrokDetector.cjs');

test('parseNgrokApiResponse extracts https public_url correctly', () => {
  const mockResponse = {
    tunnels: [
      { proto: 'http', public_url: 'http://abc.ngrok-free.dev' },
      { proto: 'https', public_url: 'https://abc.ngrok-free.dev' }
    ]
  };
  const url = parseNgrokApiResponse(mockResponse);
  assert.equal(url, 'https://abc.ngrok-free.dev');
});

test('parseNgrokApiResponse falls back to first tunnel if no explicit https proto is set', () => {
  const mockResponse = {
    tunnels: [
      { proto: 'http', public_url: 'http://abc.ngrok-free.dev' }
    ]
  };
  assert.equal(parseNgrokApiResponse(mockResponse), 'http://abc.ngrok-free.dev');
});

test('parseNgrokApiResponse returns null for empty or invalid input', () => {
  assert.equal(parseNgrokApiResponse({ tunnels: [] }), null);
  assert.equal(parseNgrokApiResponse(null), null);
  assert.equal(parseNgrokApiResponse({}), null);
});
