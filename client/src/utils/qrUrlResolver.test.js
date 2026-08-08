import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolveJoinUrl, getQrCodeApiUrl } from './qrUrlResolver.js';

test('resolveJoinUrl returns origin when no customUrl is provided', () => {
  const result = resolveJoinUrl('http://localhost:5173', '');
  assert.equal(result, 'http://localhost:5173');
});

test('resolveJoinUrl handles ngrok URLs without protocol by prepending https://', () => {
  const result = resolveJoinUrl('http://localhost:5173', 'blank-sweat-irrigate.ngrok-free.dev');
  assert.equal(result, 'https://blank-sweat-irrigate.ngrok-free.dev');
});

test('resolveJoinUrl strips trailing slashes', () => {
  const result = resolveJoinUrl('https://blank-sweat-irrigate.ngrok-free.dev/', '');
  assert.equal(result, 'https://blank-sweat-irrigate.ngrok-free.dev');
});

test('getQrCodeApiUrl constructs valid API endpoint with encoded URL', () => {
  const joinUrl = 'https://blank-sweat-irrigate.ngrok-free.dev';
  const qrUrl = getQrCodeApiUrl(joinUrl, 150);
  assert.equal(
    qrUrl,
    'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https%3A%2F%2Fblank-sweat-irrigate.ngrok-free.dev'
  );
});
