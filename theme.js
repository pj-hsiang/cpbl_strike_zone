/* Local UI preference; no network requests. */
(() => {
  const key = 'cpbl-r6-theme';
  const valid = v => v === 'light' || v === 'dark';
  const query = new URLSearchParams(location.search).get('theme');
  let stored = null;
  try { stored = localStorage.getItem(key); } catch (_) {}
  let theme = valid(query) ? query : valid(stored) ? stored : 'light';
  const apply = () => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem(key, theme); } catch (_) {}
    const b = document.getElementById('themeToggle');
    if (b) { b.textContent = theme === 'dark' ? '☀ 切換亮色模式' : '☾ 切換暗色模式'; b.setAttribute('aria-pressed', String(theme === 'dark')); }
    // file:// storage is browser-dependent; internal links carry the preference too.
    document.querySelectorAll('a[href]').forEach(a => {
      const href = a.getAttribute('href');
      if (/^(index|guide|model)\.html(?:\?.*)?$/.test(href)) {
        a.setAttribute('href', href.split('?')[0] + '?theme=' + theme);
      }
    });
  };
  apply();
  document.addEventListener('DOMContentLoaded', () => {
    apply();
    document.getElementById('themeToggle')?.addEventListener('click', () => {
      theme = theme === 'dark' ? 'light' : 'dark';
      // Keep an existing query parameter consistent with reloads.
      if (new URLSearchParams(location.search).has('theme')) {
        try { const u = new URL(location.href); u.searchParams.set('theme', theme); history.replaceState(null, '', u); } catch (_) {}
      }
      apply();
    });
  });
})();
