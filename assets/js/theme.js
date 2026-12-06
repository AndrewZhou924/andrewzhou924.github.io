(function () {
  'use strict';

  var root = document.documentElement;
  var button = document.querySelector('.theme-toggle');
  var system = window.matchMedia('(prefers-color-scheme: dark)');

  function render() {
    var preference = root.dataset.theme;
    var dark = preference ? preference === 'dark' : system.matches;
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
