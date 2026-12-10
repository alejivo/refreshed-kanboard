(function (root) {
  function resolveTheme(stored, prefersDark) {
    if (stored === 'light' || stored === 'dark') return stored;
    return prefersDark ? 'dark' : 'light';
  }
  function nextTheme(current) {
    return current === 'dark' ? 'light' : 'dark';
  }
  function resolveSidebarMode(stored) {
    return stored === 'collapsed' ? 'collapsed' : 'expanded';
  }
  function toggleSidebarMode(current) {
    return current === 'collapsed' ? 'expanded' : 'collapsed';
  }
  var api = { resolveTheme: resolveTheme, nextTheme: nextTheme, resolveSidebarMode: resolveSidebarMode, toggleSidebarMode: toggleSidebarMode };
  root.RefreshedKanboardTheme = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : global);