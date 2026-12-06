(function () {
  'use strict';

  var header = document.querySelector('.masthead');
  if (!header) return;

  var sections = [];
  header.querySelectorAll('nav a').forEach(function (link) {
    var url = new URL(link.href);
    if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
    var target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
    if (target) sections.push({ link: link, target: target });
  });

  var queued = false;
  function update() {
    queued = false;
    var height = Math.ceil(header.getBoundingClientRect().height);
    document.body.style.setProperty('--profile-header-height', height + 'px');
    if (!sections.length) return;

    var current = sections[0];
    var offset = height + (window.innerWidth <= 640 ? 16 : 24) + 2;
    sections.forEach(function (section) {
      if (section.target.getBoundingClientRect().top <= offset) current = section;
    });
    sections.forEach(function (section) {
      if (section === current) section.link.setAttribute('aria-current', 'location');
      else section.link.removeAttribute('aria-current');
    });
  }

  function scheduleUpdate() {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(update);
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('hashchange', scheduleUpdate);
  if ('ResizeObserver' in window) new ResizeObserver(scheduleUpdate).observe(header);
  update();
}());
