// Runs synchronously in <head> before CSS parses, so saved theme overrides
// prefers-color-scheme without a flash of wrong theme on load.
(() => {
  try {
    const t = localStorage.getItem('theme');
    if (!t || t === 'system') return; // let prefers-color-scheme handle it
    // light / dark / named custom themes — all set data-theme so CSS can key off it
    document.documentElement.setAttribute('data-theme', t);
  } catch {}
})();
