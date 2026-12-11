import test from 'node:test';
import assert from 'node:assert/strict';
import { stitchRoutes } from './app.mjs';

test('one full cross has two diagonals and a single reverse link', () => {
  const { violet } = stitchRoutes([[1, 1, 'violet']], 2);
  assert.equal(violet.front.length, 2);
  assert.equal(violet.back.length, 1);
  assert.ok(Math.abs(violet.frontLength - 2 * Math.SQRT2 * 2) < 1e-9);
  assert.equal(violet.backLength, 2);
});

test('consecutive same-color cells add travel and other colors do not', () => {
  const result = stitchRoutes([[1, 1, 'violet'], [3, 1, 'mint'], [2, 1, 'violet']], 2);
  assert.equal(result.violet.back.length, 3);
  assert.equal(result.mint.back.length, 1);
});

test('rejects overlapping cells and invalid pitch', () => {
  assert.throws(() => stitchRoutes([[0, 0, 'mint'], [0, 0, 'violet']], 2), RangeError);
  assert.throws(() => stitchRoutes([], .5), RangeError);
});

test('nearest-next placement can shorten reverse-side distance', () => {
  const points = [[0,0,'mint'], [7,0,'mint'], [1,0,'mint']];
  const ordered = stitchRoutes(points, 2);
  const nearest = stitchRoutes(points, 2, 'nearest');
  assert.equal(nearest.mint.frontLength, ordered.mint.frontLength);
  assert.ok(nearest.mint.backLength < ordered.mint.backLength);
  assert.throws(() => stitchRoutes([[1,2,'mint','extra']], 2), RangeError);
});
