// Shared by the live download page and the release snapshot in GitHub Actions.
const FLauncherReleases = (() => {
  'use strict';

  const REPO = 'SuperZero1288/F-Launcher';
  const RELEASES_URL = 'https://github.com/' + REPO + '/releases';
  const FORM_RE = /^FORM-(?:\d{2}|[1-9]\d{2,})\.(?:\d{2}|[1-9]\d{2,})\.(?:\d{3}|[1-9]\d{3,})(?:-(dev|alpha|beta|rc)\.[1-9]\d*)?$/;
  const CH_LABEL = { stable: '正式版', rc: 'RC', beta: 'ベータ版', alpha: 'アルファ版', dev: '開発版' };

  function cleanNotes(body) {
    return body.replace(/<details>[\s\S]*?<\/details>/gi, '')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/^#+\s*/gm, '')
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .trim();
  }

  function parseGitHubReleases(items) {
    const out = [];
    for (const item of items) {
      if (!item || item.draft !== false || !Array.isArray(item.assets)) continue;
      const tag = item.tag_name;
      const match = typeof tag === 'string' && FORM_RE.exec(tag);
      if (!match || !Number.isFinite(Date.parse(item.published_at))) continue;
      const apkName = 'FLauncher-' + tag + '.apk';
      const apkUrl = RELEASES_URL + '/download/' + tag + '/' + apkName;
      const apk = item.assets.find(a => a && a.name === apkName && a.state === 'uploaded' &&
        Number.isSafeInteger(a.size) && a.size > 0 && a.browser_download_url === apkUrl);
      if (!apk) continue;
      const body = item.body || '';
      const digest = /^sha256:([a-f0-9]{64})$/i.exec(apk.digest) || body.match(/\b([a-f0-9]{64})\b/i);
      out.push({
        tag,
        name: item.name || 'F Launcher — ' + tag.replace('FORM-', 'FORM '),
        channel: match[1] || 'stable',
        publishedAt: item.published_at,
        apkUrl,
        size: apk.size,
        htmlUrl: RELEASES_URL + '/tag/' + tag,
        sha256: digest ? digest[1].toLowerCase() : '',
        notes: cleanNotes(body),
      });
    }
    return out.sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
  }

  const fmtSize = bytes => (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  // Keep the publication date consistent on the site and on the build runner (JST).
  const fmtDate = iso => new Date(Date.parse(iso) + 9 * 3600000).toISOString().slice(0, 10);

  function latestFields(rel) {
    const ver = rel.tag.replace('FORM-', 'FORM ');
    const meta = fmtSize(rel.size) + ' · Android 4.4 以降';
    return {
      links: { heroApkBtn: rel.apkUrl, latestApkBtn: rel.apkUrl, latestNotesBtn: rel.htmlUrl },
      text: {
        heroMeta: ver + ' · ' + meta + ' · 無料・広告なし',
        latestVer: ver,
        latestSub: CH_LABEL[rel.channel] + ' · ' + fmtDate(rel.publishedAt) + ' · ' + meta,
        latestShaText: rel.sha256 ? 'SHA-256: ' + rel.sha256 : '',
      },
    };
  }

  return { REPO, CH_LABEL, parseGitHubReleases, fmtDate, fmtSize, latestFields };
})();

if (typeof module !== 'undefined') module.exports = FLauncherReleases;
