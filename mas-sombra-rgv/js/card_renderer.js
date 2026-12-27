/**
 * Shared Side-by-Side Bilingual (ES + EN) 4:5 Social Mix-and-Match Card Renderer
 * Used on index.html preview, card-mixer.html live studio, and headless 1080x1350 PNG export.
 */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  window.buildMixCardHtml = function (opts) {
    var tree = opts.tree;
    var nursery = opts.nursery;
    var hook = opts.hook;
    var style = opts.style || 'ticket'; // 'ticket' | 'ribbon' | 'duotone'
    var hEs = opts.customEs || hook.headline_es;
    var hEn = opts.customEn || hook.headline_en;
    var sEs = opts.subEs || hook.sub_es;
    var sEn = opts.subEn || hook.sub_en;

    var nurseryTitle = nursery
      ? ('📍 ' + nursery.name + ' (' + nursery.city + ')')
      : '📍 Viveros Nativos del Valle • Local RGV Native Nurseries';
    var nurserySub = nursery
      ? (nursery.address + ' • ' + nursery.phone + (nursery.call_ahead ? ' (Llama antes / Call ahead)' : ''))
      : 'Harlingen • Weslaco • Mission • Linn • Rio Grande City — Pide árboles nativos de 1 o 5 galones';

    var wireBadge = tree.wire_safe
      ? '⚡ Bajo cables OK / Wire-Safe (' + tree.height_ft + ')'
      : '🏡 Sombra / Shade: ' + tree.height_ft + ' (' + tree.slab_dist_ft + ' losa)';

    return (
      '<article class="mix-card style-' + esc(style) + '" id="liveMixCard" style="--mc-tone:' + esc(tree.duotone || '#164A38') + ';">' +
      '<img class="mc-photo" src="' + esc(tree.photo) + '" alt="' + esc(tree.name_es) + '" />' +
      '<div class="mc-duotone"></div>' +
      '<div class="mc-overlay"></div>' +
      '<div class="mc-inner">' +
      '<div>' +
      '<div class="mc-top-row">' +
      '<span class="mc-species-pill" style="white-space:nowrap;">🌿 ' + esc(tree.name_es) + ' &middot; <em>' + esc(tree.latin) + '</em></span>' +
      '<span class="mc-zone-pill" style="white-space:nowrap;">' + esc(wireBadge) + '</span>' +
      '</div>' +
      '<div class="mc-ribbon-box">' +
      '<div class="mc-ribbon-es">' + esc(hEs) + ' 🌳</div>' +
      '<div class="mc-ribbon-en">' + esc(hEn) + '</div>' +
      '</div>' +
      '</div>' +
      '<div class="mc-editorial-box">' +
      '<div class="mc-bi-headlines">' +
      '<div class="mc-h-es">' + esc(hEs) + '</div>' +
      '<div class="mc-h-en">' + esc(hEn) + '</div>' +
      '</div>' +
      '<div class="mc-bi-subs">' +
      '<div>' + esc(sEs) + '</div>' +
      '<div>' + esc(sEn) + '</div>' +
      '</div>' +
      '</div>' +
      '<div class="mc-nursery-ticket">' +
      '<div class="mc-nt-left">' +
      '<strong>' + esc(nurseryTitle) + '</strong>' +
      '<span>' + esc(nurserySub) + '</span>' +
      '</div>' +
      '<div class="mc-nt-right">' +
      '<div class="mc-nt-stamp">OTRO SANTA ANA</div>' +
      '<div class="mc-nt-cit">Más Sombra RGV &bull; [' + esc(hook.cit_id || 'CIT-04') + ']</div>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</article>'
    );
  };
})();
