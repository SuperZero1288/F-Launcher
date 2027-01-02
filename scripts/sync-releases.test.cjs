'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { updatePage } = require('./sync-releases.cjs');
const { parseGitHubReleases } = require('../docs/releases.js');

const html = fs.readFileSync(path.join(__dirname, '../docs/index.html'), 'utf8').replace(/\r\n/g, '\n');
const digest = 'a'.repeat(64);
const base = 'https://github.com/SuperZero1288/F-Launcher/releases';
function release(tag, published) {
  const name = 'FLauncher-' + tag + '.apk';
  return {
    tag_name: tag, draft: false, published_at: published,
    assets: [{ name, size: 2 * 1024 * 1024, state: 'uploaded', digest: 'sha256:' + digest,
      browser_download_url: base + '/download/' + tag + '/' + name }],
  };
}
const legacyBeta = release('FORM-00.01.000-beta.2', '2026-12-30T09:50:08Z');
const beta = release('FORM-00.beta.3', '2027-01-01T16:00:00Z');
const stable = release('FORM-01.rl.0', '2027-01-02T16:00:00Z');
const patch = release('FORM-01.rl.0-1', '2027-01-03T16:00:00Z');

test('published pre-releases, official RL builds and legacy history update all static links', () => {
  const preview = updatePage(html, [legacyBeta, beta], beta.tag_name);
  assert.ok(preview.includes('ベータ版 · 2027-01-02 · 2.0 MB'));
  assert.ok(preview.includes(legacyBeta.assets[0].browser_download_url));
  const items = [legacyBeta, beta, stable, patch];
  const next = updatePage(preview, items, patch.tag_name);
  for (const id of ['heroApkBtn', 'latestApkBtn']) {
    assert.ok(next.includes('id="' + id + '" href="' + patch.assets[0].browser_download_url + '"'));
  }
  assert.ok(next.includes('id="latestNotesBtn" href="' + base + '/tag/' + patch.tag_name + '"'));
  assert.ok(next.includes('id="latestVer">FORM 01.rl.0-1</'));
  assert.ok(next.includes('id="heroMeta">FORM 01.rl.0-1 · 2.0 MB'));
  assert.ok(next.includes('id="latestSub">正式版 · 2027-01-04 · 2.0 MB'));
  assert.ok(next.includes('id="latestShaText">SHA-256: ' + digest));
  assert.ok(next.includes(beta.assets[0].browser_download_url));
  assert.equal(updatePage(next, items), next);
});

test('never substitute drafts, invalid FORM tags, unrelated APKs or unfinished uploads', () => {
  const invalid = [
    { ...stable, draft: true }, { ...stable, assets: [] }, { ...stable, tag_name: 'other' },
    release('FORM-00.rl.0', '2027-01-02T16:00:00Z'),
    release('FORM-01.beta.0', '2027-01-02T16:00:00Z'),
    release('FORM-0.beta.3', '2027-01-02T16:00:00Z'),
    ...[{ state: 'starter' }, { size: 0 }, { name: 'debug.apk' }, { browser_download_url: 'https://example.org/file' }]
      .map(changes => ({ ...stable, assets: [{ ...stable.assets[0], ...changes }] })),
  ];
  assert.deepEqual(parseGitHubReleases([...invalid, beta]).map(r => r.tag), [beta.tag_name]);
  assert.throws(() => updatePage(html, invalid));
  assert.throws(() => updatePage(html, [beta], stable.tag_name));
  assert.throws(() => updatePage(html.replace('id="heroMeta"', ''), [beta]));
});

test('use the asset checksum and keep note text inside the script', () => {
  const body = '</script><script>unexpected()</script> ' + 'b'.repeat(64);
  const next = updatePage(html, [{ ...beta, body }]);
  assert.ok(!next.includes('</script><script>unexpected'));
  assert.ok(next.includes('id="latestShaText">SHA-256: ' + digest));
});
