/**
 * Shared Bilingual Masthead & Footer Injector for Más Sombra RGV · Shade RGV
 */
(function () {
  'use strict';

  var NAV_ITEMS = [
    { id: 'home', href: 'index.html', es: 'Inicio y Plan', en: 'Storyboard Hub' },
    { id: 'mixer', href: 'card-mixer.html', es: 'Mezclador Social', en: 'Mix & Match Cards' },
    { id: 'field-archive', href: 'field-archive.html', es: 'Archivo #001–#050', en: 'Field Archive' },
    { id: 'tree-finder-19', href: 'tree-finder-19.html', es: '19 Árboles (GPS)', en: '19-Tree GPS Finder' },
    { id: 'map', href: 'canopy-map.html', es: '¿Dónde Falta Sombra?', en: 'Canopy-Light Map' },
    { id: 'right-tree', href: 'right-tree.html', es: 'Árbol Correcto', en: 'Right Tree, Right Place' },
    { id: 'nurseries', href: 'nurseries.html', es: 'Viveros del Valle', en: 'Local RGV Nurseries' },
    { id: 'citations', href: 'citations.html', es: 'Citas y Archivo', en: 'Citations & Archive' }
  ];

  window.renderSiteChrome = function (activeId) {
    var headerEl = document.getElementById('siteHeader');
    if (headerEl) {
      var linksHtml = NAV_ITEMS.map(function (item) {
        var cls = 'nav-link' + (item.id === activeId ? ' active' : '');
        return (
          '<a class="' + cls + '" href="' + item.href + '">' +
          '<span class="es">' + item.es + '</span>' +
          '<span class="en">' + item.en + '</span>' +
          '</a>'
        );
      }).join('');

      headerEl.innerHTML =
        '<div class="header-inner">' +
        '<a class="brand-mark" href="index.html">' +
        '<div class="brand-seal">🌳</div>' +
        '<div class="brand-titles">' +
        '<strong>Más Sombra RGV &middot; Shade RGV</strong>' +
        '<span>TU PATIO ES OTRO SANTA ANA &bull; YOUR YARD IS ANOTHER SANTA ANA</span>' +
        '</div>' +
        '</a>' +
        '<nav class="main-nav" aria-label="Primary Bilingual Navigation">' +
        linksHtml +
        '</nav>' +
        '</div>';
    }

    var footerEl = document.getElementById('siteFooter');
    if (footerEl) {
      footerEl.innerHTML =
        '<div style="max-width:1460px;margin:0 auto;display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;">' +
        '<div><strong>Más Sombra RGV &middot; Shade RGV</strong> &mdash; Movimiento ciudadano abierto por los árboles nativos del sur de Texas / Open community native canopy hub for the Rio Grande Valley.</div>' +
        '<div>Fotos reales del Valle en Dominio Público (<code>CC0 1.0</code>) &bull; Datos verificados en <a href="citations.html">Citas y Evidencia / Citation Vault</a></div>' +
        '</div>';
    }
  };
})();
