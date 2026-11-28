import assert from 'node:assert/strict';
import test from 'node:test';
import { slugifyProjectName } from '../src/project-name.mjs';

test('normalizes case and repeated spaces', () => {
  assert.equal(slugifyProjectName('  Hello   World  '), 'hello-world');
});

test('uses interior punctuation as a separator', () => {
  assert.equal(slugifyProjectName('Hello, World'), 'hello-world');
});
