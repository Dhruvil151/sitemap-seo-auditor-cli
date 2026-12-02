import test from 'node:test';
import assert from 'node:assert/strict';
import { formatHelp, runCli, PLUGIN_META } from '../src/index.js';

test('PLUGIN_META matches expected runtime', () => {
  assert.equal(PLUGIN_META.slug, "sitemap-seo-auditor-cli");
  assert.equal(PLUGIN_META.runtime, 'node-cli');
});

test('--help prints usage information', () => {
  const res = runCli(['--help']);
  assert.equal(res.exitCode, 0);
  assert.match(res.stdout, /Usage:/);
  assert.equal(res.stdout, formatHelp());
});

test('--json outputs structured payload', () => {
  const res = runCli(['--json', 'sample']);
  assert.equal(res.exitCode, 0);
  const parsed = JSON.parse(res.stdout);
  assert.equal(parsed.ok, true);
  assert.deepEqual(parsed.args, ['sample']);
});
