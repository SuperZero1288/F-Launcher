// GitHub's /latest endpoint omits pre-releases. Use the most recently published
// FORM release with a complete, matching APK. A tag alone is not a download.
(() => {
  'use strict';
  const repo = 'SuperZero1288/F-Launcher';
  const releases = `https://github.com/${repo}/releases`;
  const download = document.getElementById('flDownload');
  const notes = document.getElementById('flNotes');
  const version = document.getElementById('flVersion');
  const channels = { dev: '開発版', alpha: 'アルファ版', beta: 'ベータ版', rc: 'リリース候補版' };
  const form = /^FORM-(?:\d{2}|[1-9]\d{2,})\.(?:\d{2}|[1-9]\d{2,})\.(?:\d{3}|[1-9]\d{3,})(?:-(dev|alpha|beta|rc)\.[1-9]\d*)?$/;

  function findApk(items) {
    let newest = null;
    for (const item of items) {
      if (!item || item.draft !== false || !Array.isArray(item.assets)) continue;
      const tag = item.tag_name;
      const match = typeof tag === 'string' && form.exec(tag);
      if (!match || !!match[1] !== item.prerelease) continue;
      const published = Date.parse(item.published_at);
      if (!Number.isFinite(published) || (newest && published <= newest.published)) continue;
      const filename = `FLauncher-${tag}.apk`;
      const url = `${releases}/download/${tag}/${filename}`;
      const apk = item.assets.find(asset => asset && asset.name === filename &&
        asset.state === 'uploaded' && asset.size > 0 && asset.browser_download_url === url);
      if (apk) newest = { tag, published, url, channel: channels[match[1]] };
    }
    return newest;
  }

  function showRelease(apk) {
    const label = apk && apk.tag.replace('FORM-', 'FORM ');
    download.href = apk ? apk.url : releases;
    download.querySelector('span').textContent = apk
      ? `${apk.channel || 'APK'}をダウンロード` : 'GitHubから入手';
    notes.href = version.href = apk ? `${releases}/tag/${apk.tag}` : releases;
    notes.textContent = apk ? `${label} のリリースノート` : 'リリースノート';
    version.textContent = label || 'GitHub Releases で確認';
  }

  // The static links also work without JavaScript or if the public API is rate limited.
  const interval = 10 * 60 * 1000;
  let lastCheck = 0;
  async function refresh() {
    if (Date.now() - lastCheck < interval) return;
    lastCheck = Date.now();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      const response = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=30`,
        { signal: controller.signal, credentials: 'omit' });
      showRelease(response.ok ? findApk(await response.json()) : null);
    } catch {
      showRelease(null);
    } finally {
      clearTimeout(timer);
    }
  }

  refresh();
  const whenVisible = () => { if (!document.hidden) refresh(); };
  document.addEventListener('visibilitychange', whenVisible);
  window.addEventListener('pageshow', whenVisible);
  setInterval(whenVisible, interval);
})();
