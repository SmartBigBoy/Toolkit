/* 共享渲染：浏览器直接用，build_static.mjs 也用它生成静态快照。 */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.MP_RENDER = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function esc(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function linkFor(links, id, fallback) {
    return (links && links[id]) || fallback;
  }

  function catName(categories, id) {
    var c = (categories || []).find(function (x) { return x.id === id; });
    return c ? c.name : '';
  }

  function searchText(p, categories) {
    var subs = (p.links || []).map(function (l) { return l.name; }).join(' ');
    return [p.name, p.en, p.code, p.desc, catName(categories, p.cat), subs, p.tag]
      .filter(Boolean).join(' ').toLowerCase();
  }

  function featuredHTML(featured, links) {
    if (!featured || !featured.length) return '';

    var main = featured[0];
    var mainUrl = linkFor(links, main.id, main.url);
    var mainHTML =
      '<a class="offer offer-main" href="' + esc(mainUrl) + '" target="_blank" rel="noopener sponsored">' +
        '<span class="offer-top"><span class="stamp">' + esc(main.code) + '</span>' +
          '<span class="tag">' + esc(main.tag || '') + '</span></span>' +
        '<h3 class="offer-name">' + esc(main.name) + '</h3>' +
        '<p class="offer-desc">' + esc(main.desc) + '</p>' +
        (main.points && main.points.length
          ? '<ul class="offer-points">' + main.points.map(function (p) {
              return '<li>' + esc(p) + '</li>';
            }).join('') + '</ul>'
          : '') +
        '<span class="offer-foot"><span class="offer-cta">' + esc(main.cta || '查看官网') + '</span>' +
          '<span class="offer-src">腾讯云官网</span></span>' +
        '<span class="offer-watermark" aria-hidden="true">' + esc(main.code) + '</span>' +
      '</a>';

    var sides = (featured.slice(1) || []).map(function (f) {
      var url = linkFor(links, f.id, f.url);
      return '<a class="offer" href="' + esc(url) + '" target="_blank" rel="noopener sponsored">' +
        '<span class="offer-top"><span class="stamp">' + esc(f.code) + '</span>' +
          '<span class="tag">' + esc(f.tag || '') + '</span></span>' +
        '<h3 class="offer-name">' + esc(f.name) + '</h3>' +
        '<p class="offer-desc">' + esc(f.desc) + '</p>' +
        '<span class="offer-foot"><span class="offer-cta">' + esc(f.cta || '查看官网') + '</span>' +
          '<span class="offer-src">腾讯云官网</span></span>' +
      '</a>';
    }).join('');

    return mainHTML + (sides ? '<div class="offer-side">' + sides + '</div>' : '');
  }

  function catalogHTML(products, categories, links) {
    return (products || []).map(function (p) {
      var cat = catName(categories, p.cat);
      var url = linkFor(links, p.id, p.url);
      var data = ' data-cat="' + esc(p.cat) + '" data-search="' + esc(searchText(p, categories)) + '"';
      var id = ' id="product-' + esc(p.id) + '"';
      var hot = p.hot ? '<span class="p-hot">推荐</span>' : '';

      if (p.links && p.links.length) {
        var subs = p.links.map(function (l) {
          var subUrl = linkFor(links, p.id + ':' + l.name, l.url);
          return '<a href="' + esc(subUrl) + '" target="_blank" rel="noopener sponsored">' + esc(l.name) + '</a>';
        }).join('');
        return '<article class="product group"' + id + data + '>' +
          '<div class="p-top"><span class="stamp">' + esc(p.code) + '</span>' + hot +
            '<span class="p-cat">' + esc(cat) + '</span></div>' +
          '<h3 class="p-name"><a href="' + esc(url) + '" target="_blank" rel="noopener sponsored">' + esc(p.name) + '</a></h3>' +
          '<p class="p-desc">' + esc(p.desc) + '</p>' +
          '<div class="subs">' + subs + '</div>' +
        '</article>';
      }

      return '<a class="product"' + id + ' href="' + esc(url) + '" target="_blank" rel="noopener sponsored"' + data + '>' +
        '<div class="p-top"><span class="stamp">' + esc(p.code) + '</span>' + hot +
          '<span class="p-cat">' + esc(cat) + '</span></div>' +
        '<h3 class="p-name">' + esc(p.name) + '</h3>' +
        '<p class="p-desc">' + esc(p.desc) + '</p>' +
        '<div class="p-foot"><span class="p-tag">' + esc(p.tag || '') + '</span>' +
          '<span class="p-go">腾讯云官网</span></div>' +
      '</a>';
    }).join('');
  }

  function itemListJSON(products, links) {
    return {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: '腾讯云常用产品精选清单',
      description: '46 类腾讯云常用产品，按计算与存储、数据库、网络与安全、音视频、开发、AI 与企业应用整理。',
      numberOfItems: (products || []).length,
      itemListOrder: 'https://schema.org/ItemListOrderAscending',
      itemListElement: (products || []).map(function (p, i) {
        return {
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'Product',
            name: p.name,
            description: p.desc,
            url: p.url
          }
        };
      })
    };
  }

  return {
    esc: esc,
    linkFor: linkFor,
    catName: catName,
    searchText: searchText,
    featuredHTML: featuredHTML,
    catalogHTML: catalogHTML,
    itemListJSON: itemListJSON
  };
});
