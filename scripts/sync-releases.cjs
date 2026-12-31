'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { parseGitHubReleases, latestFields } = require('../docs/releases.js');

function replaceOne(html, pattern, value) {
  let matches = 0;
  const result = html.replace(pattern, (_, before, after) => {
    matches++;
    return before + value + after;
  });
  if (matches !== 1) throw new Error('Expected one download field: ' + pattern);
  return result;
}

function updatePage(html, items, publishedTag) {
  const releases = parseGitHubReleases(items);
  if (!releases.length || !releases[0].sha256) throw new Error('No complete FORM release with an APK checksum');
  if (publishedTag && !releases.some(r => r.tag === publishedTag)) {
    throw new Error('The published release and its matching APK are not available yet');
  }

  const { links, text } = latestFields(releases[0]);
  for (const [id, url] of Object.entries(links)) {
    html = replaceOne(html, new RegExp('(id="' + id + '" href=")[^"]*(")', 'g'), url);
  }
  for (const [id, label] of Object.entries(text)) {
    html = replaceOne(html, new RegExp('(id="' + id + '">)[^<]*(</)', 'g'), label);
  }

  // Keep offline summaries short. Never let release notes close the inline script.
  const snapshot = releases.map(r => ({ ...r, notes: r.notes.split('\n')[0].slice(0, 240) }));
  const json = JSON.stringify(snapshot, null, 2).replace(/</g, '\\u003c').replace(/\n/g, '\n  ');
  return replaceOne(html, /(  const FALLBACK_RELEASES = )\[[\s\S]*?\n  \](;)/g, json);
}

if (require.main === module) {
  const file = path.join(__dirname, '../docs/index.html');
  const current = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const items = JSON.parse(fs.readFileSync(0, 'utf8'));
  const next = updatePage(current, items, process.env.PUBLISHED_TAG);
  if (next !== current) fs.writeFileSync(file, next);
}

module.exports = { updatePage };
