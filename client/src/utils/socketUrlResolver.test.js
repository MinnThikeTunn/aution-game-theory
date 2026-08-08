import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolveSocketUrl } from './socketUrlResolver.js';

test('resolveSocketUrl returns undefined to rely on relative proxy connection', () => {
  const url = resolveSocketUrl();
  assert.equal(url, undefined);
});
