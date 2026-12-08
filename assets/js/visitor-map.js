(function () {
  'use strict';

  var widget = document.querySelector('.visitor-map');
  if (!widget || widget.dataset.initialized) return;
  widget.dataset.initialized = 'true';

  var status = widget.querySelector('.visitor-map__status');
  var title = widget.querySelector('.visitor-map__status-title');
  var detail = widget.querySelector('.visitor-map__status-detail');
  var placeholder = widget.querySelector('.visitor-map__placeholder');
  var imageLink = widget.querySelector('.visitor-map__image-link');
  var statsLink = widget.querySelector('.visitor-map__stats-link');
  var local = ['localhost', '127.0.0.1', '[::1]'].indexOf(location.hostname) !== -1;

  // A local preview never contacts a counter, even with production configuration.
  if (local || location.protocol === 'file:') {
    widget.hidden = false;
    widget.dataset.state = 'preview';
    widget.querySelector('.visitor-map__preview-label').hidden = false;
    title.textContent = 'Pageviews & visitor locations';
    detail.textContent = 'Local preview · no visits recorded';
    return;
  }

  // Ignore development builds, mirrors, preview hosts, and visitor opt-out signals.
  if (widget.dataset.environment !== 'production') return;
  if (navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.globalPrivacyControl === true) return;

  var imageURL, statsURL, siteURL;
  try {
    siteURL = new URL(widget.dataset.siteUrl);
    imageURL = new URL(widget.dataset.imageUrl);
    statsURL = new URL(widget.dataset.statsUrl);
  } catch (error) { return; }
  if (location.origin !== siteURL.origin || siteURL.protocol !== 'https:') return;

  function publicProviderURL(url) {
    return url.protocol === 'https:' && ['mapmyvisitors.com', 'www.mapmyvisitors.com'].indexOf(url.hostname) !== -1 && !url.username && !url.password && !url.port;
  }
  if (!publicProviderURL(imageURL) || imageURL.pathname !== '/map.png' || !imageURL.searchParams.get('d')) return;
  if (!publicProviderURL(statsURL) || !/^\/web\/[a-z0-9]+\/?$/i.test(statsURL.pathname)) return;

  widget.hidden = false;
  widget.dataset.state = 'loading';
  imageLink.href = statsURL.href;
  statsLink.href = statsURL.href;
  statsLink.hidden = false;

  var image = new Image();
  image.className = 'visitor-map__image';
  image.alt = 'Recent pageviews and approximate visitor locations, supplied by MapMyVisitors.';
  image.width = 440;
  image.height = 264;
  image.decoding = 'async';
  image.fetchPriority = 'low';
  image.referrerPolicy = 'strict-origin-when-cross-origin';

  function unavailable() {
    widget.dataset.state = 'unavailable';
    title.textContent = 'Visitor statistics unavailable';
    detail.textContent = 'You can still open the statistics page below.';
    status.hidden = false;
    imageLink.hidden = true;
  }
  var timeout = setTimeout(unavailable, 10000);
  image.onload = function () {
    clearTimeout(timeout);
    widget.dataset.state = 'ready';
    placeholder.hidden = true;
    status.hidden = true;
    imageLink.hidden = false;
  };
  image.onerror = function () { clearTimeout(timeout); unavailable(); };
  imageLink.appendChild(image);
  // Exactly one request per page load. Lazy loading would miss readers who never
  // reach the footer; polling, retries, or theme-specific URLs would add false hits.
  image.src = imageURL.href;
}());
