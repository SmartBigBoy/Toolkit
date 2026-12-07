(function () {
  'use strict';

  var THEME_KEY = 'cloud-theme';
  var PRODUCTS = window.PRODUCTS || [];
  var CATEGORIES = window.CATEGORIES || [];
  var FEATURED = window.FEATURED || [];
  var LINKS = window.PARTNER_LINKS || {};
  var R = window.MP_RENDER;

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var activeCat = 'all';
  var query = '';

  function renderFeatured() {
    var box = $('#featured-list');
    if (!box || !R) return;
    box.innerHTML = R.featuredHTML(FEATURED, LINKS);
  }

  function renderCatalog() {
    var box = $('#catalog-list');
    if (!box || !R) return;
    box.innerHTML = R.catalogHTML(PRODUCTS, CATEGORIES, LINKS);
  }

  function renderCats() {
    var box = $('#cats');
    if (!box) return;

    var counts = {};
    PRODUCTS.forEach(function (p) { counts[p.cat] = (counts[p.cat] || 0) + 1; });

    var items = [{ id: 'all', name: '全部', n: PRODUCTS.length }]
      .concat(CATEGORIES.map(function (c) {
        return { id: c.id, name: c.name, n: counts[c.id] || 0 };
      }));

    box.innerHTML = items.map(function (c) {
      return '<button class="cat-btn" type="button" data-cat="' + R.esc(c.id) + '" aria-pressed="' +
        (c.id === activeCat ? 'true' : 'false') + '">' +
        R.esc(c.name) + '<span class="n">' + c.n + '</span></button>';
    }).join('');
  }

  function setCounts() {
    var total = PRODUCTS.length;
    var cats = CATEGORIES.length;
    [
      ['#hero-total', total],
      ['#stat-products', total],
      ['#stat-cats', cats],
      ['#section-count', total + ' 类'],
      ['#foot-count', '共 ' + total + ' 类'],
      ['#result-count', '显示 ' + total + ' / ' + total]
    ].forEach(function (pair) {
      var el = $(pair[0]);
      if (el) el.textContent = pair[1];
    });
  }

  function applySkuLinks() {
    if (!R) return;
    $$('[data-sku]').forEach(function (el) {
      var id = el.getAttribute('data-sku');
      var url = R.linkFor(LINKS, id, el.getAttribute('href'));
      if (url) el.setAttribute('href', url);
    });
  }

  function updateCatButtons() {
    $$('#cats .cat-btn').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-cat') === activeCat ? 'true' : 'false');
    });
  }

  function applyFilter() {
    var q = query.trim().toLowerCase();
    var shown = 0;

    $$('#catalog-list > .product').forEach(function (el) {
      var catOk = activeCat === 'all' || el.getAttribute('data-cat') === activeCat;
      var qOk = !q || (el.getAttribute('data-search') || '').indexOf(q) !== -1;
      var ok = catOk && qOk;
      el.hidden = !ok;
      if (ok) shown++;
    });

    var count = $('#result-count');
    if (count) count.textContent = '显示 ' + shown + ' / ' + PRODUCTS.length;

    var empty = $('#empty');
    var grid = $('#catalog-list');
    if (empty) empty.hidden = shown !== 0;
    if (grid) grid.hidden = shown === 0;
  }

  function revealForHash() {
    var hash = location.hash;
    if (hash.indexOf('#product-') !== 0) return;

    if (activeCat !== 'all' || query) {
      activeCat = 'all';
      query = '';
      var search = $('#search');
      if (search) search.value = '';
      updateCatButtons();
      applyFilter();
    }

    var el = document.getElementById(hash.slice(1));
    if (!el) return;
    requestAnimationFrame(function () {
      el.scrollIntoView({
        block: 'center',
        behavior: window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
      });
    });
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem(THEME_KEY, theme); } catch (_) {}

    var btn = $('#theme-btn');
    if (btn) {
      btn.textContent = theme === 'dark' ? '浅色' : '深色';
      btn.setAttribute('aria-label', theme === 'dark' ? '切换到浅色' : '切换到深色');
    }

    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0a1016' : '#eef2f5');
  }

  function initTheme() {
    var theme = document.documentElement.dataset.theme;
    if (theme !== 'dark' && theme !== 'light') {
      try { theme = localStorage.getItem(THEME_KEY); } catch (_) {}
    }
    if (theme !== 'dark' && theme !== 'light') {
      theme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    applyTheme(theme);
  }

  function bind() {
    var cats = $('#cats');
    if (cats) {
      cats.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-cat]');
        if (!btn) return;
        activeCat = btn.getAttribute('data-cat');
        updateCatButtons();
        applyFilter();
      });
    }

    var search = $('#search');
    if (search) {
      search.addEventListener('input', function () {
        query = search.value;
        applyFilter();
      });
    }

    var reset = $('#reset');
    if (reset) {
      reset.addEventListener('click', function () {
        query = '';
        activeCat = 'all';
        if (search) search.value = '';
        updateCatButtons();
        applyFilter();
        if (search) search.focus();
        var catalog = $('#catalog');
        if (catalog) catalog.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    var themeBtn = $('#theme-btn');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
      });
    }

    window.addEventListener('hashchange', revealForHash);
  }

  function init() {
    renderFeatured();
    renderCats();
    renderCatalog();
    setCounts();
    applySkuLinks();
    applyFilter();
    initTheme();
    bind();
    revealForHash();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
