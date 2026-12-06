(function () {
  'use strict';

  var root = document.documentElement;
  var button = document.querySelector('.theme-toggle');
  var system = window.matchMedia('(prefers-color-scheme: dark)');
  // Keep the original responsive queries so explicit choices also control art.
  var sources = Array.from(document.querySelectorAll('.profile-figure source[media]')).map(function (source) {
    return { element: source, media: source.media };
  });

  function render() {
    var preference = root.dataset.theme;
    var dark = preference ? preference === 'dark' : system.matches;
    sources.forEach(function (source) {
      source.element.media = preference && source.media.includes('(prefers-color-scheme: dark)')
        ? (dark ? source.media.replace('(prefers-color-scheme: dark)', '(min-width: 0px)') : 'not all')
        : source.media;
    });
    button.dataset.mode = dark ? 'dark' : 'light';
    button.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
    button.setAttribute('aria-label', button.title);
    button.querySelector('.theme-toggle__label').textContent = dark ? 'Light' : 'Dark';
    button.hidden = false;
  }

  if (!button) return;
  button.addEventListener('click', function () {
    var dark = root.dataset.theme ? root.dataset.theme === 'dark' : system.matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('profile-theme', root.dataset.theme); } catch (error) { /* The current page still switches. */ }
    render();
  });
  system.addEventListener('change', render);
  window.addEventListener('storage', function (event) {
    if (event.key !== 'profile-theme' && event.key !== null) return;
    if (event.newValue === 'light' || event.newValue === 'dark') root.dataset.theme = event.newValue;
    else delete root.dataset.theme;
    render();
  });
  render();
}());
