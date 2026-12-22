/* Orla & Ivy: page composition. */
(function () {
  'use strict';
  var A = window.APP, cfg = A.cfg, S = A.SVG, V = window.VIEW, C = window.CVIEW;
  var esc = V.esc, L = V.L, t = V.t, money = V.money;
  var cat = function (id) { return cfg.categories.filter(function (c) { return c.id === id; })[0]; };
  var K = cfg.copy;
  function heroPick() {
    var n = A.catalog().filter(function (p) { return p.isNew; });
    return n[0] || A.catalog()[0];
  }

  function lines(o) { var parts = t(o).split('|'); return parts[0] + (parts[1] ? '<br><em>' + parts[1] + '</em>' : ''); }

  function banner() {
    var b = A.overlay().banner;
    if (!b || !b.on) return '';
    return '<div class="banner"><div class="banner-track"><span>' + esc(t(b)) + '</span><span>' + esc(t(b)) + '</span><span>' + esc(t(b)) + '</span></div></div>';
  }

  function hero() {
    return '<section class="hero">' +
      '<div class="hero-copy">' +
        '<div class="eyebrow rv">' + esc(t(cfg.tagline)) + '</div>' +
        '<h1 class="hero-title rv">' + lines(K.heroTitle) + '</h1>' +
        '<p class="lede rv">' + esc(t(K.heroLede)) + '</p>' +
        '<div class="hero-actions rv"><button class="btn btn-lg" data-go="/shop">' + L('shopAll') + '</button>' +
        '<button class="btn btn-ghost btn-lg" data-go="/collections">' + L('collections') + '</button></div>' +
        '<div class="hero-meta rv">' + K.meta.map(function (m) { return '<span>' + esc(t(m)) + '</span>'; }).join('') + '</div>' +
      '</div>' +
      '<div class="hero-media rv"><div class="hero-frame"><img src="' + A.img(cfg.heroImg || 'hero.jpg') + '" alt="Freshwater pearl necklace worn at the collarbone"></div>' +
        '<div class="hero-ring" aria-hidden="true"></div>' +
        '<div class="hero-tag" data-go="/p/' + A.slugOf(heroPick()) + '"><span>' + L('newOnly') + '</span><b>' + esc(t(heroPick().name)) + '</b><em>' + money(heroPick().price) + '</em></div>' +
      '</div>' +
    '</section>';
  }

  function marquee() {
    var row = K.marquee.map(function (i) { return '<span>' + esc(t(i)) + '</span><i>' + S.spark + '</i>'; }).join('');
    return '<div class="marquee" aria-hidden="true"><div class="marquee-track">' + row + row + '</div></div>';
  }

  function collections() {
    var list = cfg.collections || [];
    return '<section class="wrap section">' + V.sectionHead(t(K.collEyebrow), t(K.collTitle), { href: '/shop', label: L('viewAll') }) +
      '<div class="coll-grid">' + list.map(function (c, i) {
        var n = A.catalog().filter(function (p) { return (p.coll || []).indexOf(c.id) > -1; }).length;
        return '<a class="coll-tile rv' + (i === 0 ? ' wide' : '') + '" data-go="/shop?coll=' + c.id + '">' +
          '<img src="' + A.img(c.img) + '" alt="' + esc(t(c.name)) + '" loading="lazy" decoding="async">' +
          '<div class="coll-info"><h3>' + esc(t(c.name)) + '</h3><span>' + n + ' ' + L('pieces') + '</span>' +
          '<em>' + esc(t(c.note)) + '</em></div></a>';
      }).join('') + '</div></section>';
  }

  function categories() {
    return '<section class="wrap section">' + V.sectionHead(t(K.catEyebrow), t(K.catTitle), { href: '/shop', label: L('viewAll') }) +
      '<div class="cat-strip">' + cfg.categories.map(function (c) {
        var n = A.catalog().filter(function (p) { return p.cat === c.id; }).length;
        return '<a class="cat-tile rv" data-go="/shop/' + c.id + '">' +
          '<div class="cat-tile-img"><img src="' + A.img(c.img) + '" alt="' + esc(t(c.name)) + '" loading="lazy" decoding="async"></div>' +
          '<b>' + esc(t(c.name)) + '</b><span>' + n + '</span></a>';
      }).join('') + '</div></section>';
  }

  function newIn() {
    var list = A.catalog().filter(function (p) { return p.isNew; });
    if (list.length < 6) list = list.concat(A.catalog().filter(function (p) { return !p.isNew; }));
    return '<section class="wrap section">' + V.sectionHead(t(K.newEyebrow), t(K.newTitle), { href: '/shop?new=1', label: L('viewAll') }) +
      '<div class="rail">' + list.slice(0, 8).map(function (p) { return '<div class="rail-item">' + V.card(p) + '</div>'; }).join('') + '</div></section>';
  }

  function editorial() {
    return '<section class="section editorial"><div class="wrap editorial-grid">' +
      '<div class="editorial-media rv"><img src="' + A.img(cfg.editorial || 'edit.jpg') + '" alt="The jeweller workbench"></div>' +
      '<div class="editorial-copy rv"><div class="eyebrow">' + esc(t(K.studioEyebrow)) + '</div>' +
        '<h2 class="display">' + esc(t(K.studioTitle)) + '</h2>' +
        '<p class="lede">' + esc(t(K.studioBody)) + '</p>' +
        '<ol class="notes">' + K.studioNotes.map(function (n, i) { return '<li><b>0' + (i + 1) + '</b><span>' + esc(t(n)) + '</span></li>'; }).join('') + '</ol>' +
        '<button class="btn btn-ghost" data-go="/about">' + L('readMore') + '</button></div>' +
    '</div></section>';
  }

  function journalTeaser() {
    return '<section class="wrap section">' + V.sectionHead(t(K.journalEyebrow), t(K.journalTitle), { href: '/journal', label: L('viewAll') }) +
      '<div class="journal-grid">' + cfg.journal.map(function (j, i) {
        return '<article class="journal-card rv"><span class="journal-n">0' + (i + 1) + '</span><h3>' + esc(t(j.t)) + '</h3><p>' + esc(t(j.d)) + '</p>' +
          '<button class="link-arrow" data-go="/journal">' + L('readMore') + ' ' + S.arrow + '</button></article>';
      }).join('') + '</div></section>';
  }

  function gifting() {
    return '<section class="wrap section"><div class="gift-band rv"><div><div class="eyebrow">Gifting</div>' +
      '<h2 class="display">Wrapped, carded, ready.</h2>' +
      '<p>Every order leaves in a cotton pouch inside a box, with a card you can write on. Add a note at checkout and we hand-write it.</p></div>' +
      '<div class="gift-actions"><button class="btn" data-go="/shop">' + L('shopAll') + '</button><button class="btn btn-ghost" data-go="/contact">' + L('contact') + '</button></div></div></section>';
  }

  function home() {
    return hero() + marquee() + newIn() + categories() + collections() + editorial() + journalTeaser() + gifting();
  }

  function collectionsPage() {
    return '<section class="wrap page-head"><div class="eyebrow">' + L('collections') + '</div><h1 class="display">' + esc(t(K.collEyebrow)) + '</h1>' +
      '<p class="lede">' + esc(t(cfg.shopLede)) + '</p></section>' +
      '<section class="wrap"><div class="coll-grid all">' + cfg.categories.map(function (c) {
        return '<a class="coll-tile rv" data-go="/shop/' + c.id + '"><img src="' + A.img(c.img) + '" alt="' + esc(t(c.name)) + '">' +
          '<div class="coll-info"><h3>' + esc(t(c.name)) + '</h3><span>' + A.catalog().filter(function (p) { return p.cat === c.id; }).length + ' pieces</span></div></a>';
      }).join('') + '</div></section>' + gifting();
  }

  function journalPage() {
    return '<section class="wrap page-head"><div class="eyebrow">' + L('journal') + '</div><h1 class="display">' + esc(t(K.journalTitle)) + '</h1></section>' +
      '<section class="wrap"><div class="journal-list">' + cfg.journal.map(function (j, i) {
        return '<article class="journal-post rv"><span class="journal-n">0' + (i + 1) + '</span><div><h2>' + esc(t(j.t)) + '</h2><p>' + esc(t(j.d)) + '</p></div></article>';
      }).join('') + '</div></section>';
  }

  function aboutPage() {
    return '<section class="wrap page-head"><div class="eyebrow">' + L('about') + '</div><h1 class="display">' + lines(K.aboutTitle) + '</h1>' +
      '<p class="lede">' + esc(t(K.aboutLede)) + '</p></section>' +
      '<section class="wrap about-grid"><div class="rv"><img src="' + A.img(cfg.editorial || 'edit.jpg') + '" alt="Studio bench"></div>' +
      '<div class="rv"><h2 class="display">What we do</h2><p>Solid gold rather than plating, freshwater pearl rather than shell, natural stone rather than glass. Each piece is finished by hand and checked in daylight before it is packed.</p>' +
      '<h2 class="display">What we do not do</h2><p>No seasonal churn, no invented scarcity, no reviews we wrote ourselves. If something is out of stock, it is because it is being made.</p>' +
      '<button class="btn" data-go="/shop">' + L('shopAll') + '</button></div></section>';
  }

  function contactPage() {
    return '<section class="wrap page-head"><div class="eyebrow">' + L('contact') + '</div><h1 class="display">' + esc(t(K.contactTitle)) + '</h1>' +
      '<p class="lede">' + esc(t(K.contactLede)) + '</p></section>' +
      '<section class="wrap contact-grid"><form class="contact-form rv" data-contact>' +
      '<label class="field"><span>' + L('name') + '</span><input class="input" name="name" required></label>' +
      '<label class="field"><span>' + L('email') + '</span><input class="input" name="email" type="email" required></label>' +
      '<label class="field"><span>' + esc(t(K.messageLabel)) + '</span><textarea class="input" name="msg" rows="4" required></textarea></label>' +
      '<button class="btn" type="submit">Send</button></form>' +
      '<aside class="contact-side rv"><h3>Studio hours</h3><p>Monday to Friday, 10:00 to 18:00 EET</p>' +
      '<h3>Repairs</h3><p>Free within the first year on any piece bought here.</p>' +
      '<h3>Shipping</h3><p>Free over $95. Tracked worldwide.</p></aside></section>';
  }

  function render(route) {
    var inner;
    switch (route.name) {
      case 'home': inner = home(); break;
      case 'shop': inner = C.shop(route); break;
      case 'p': inner = C.product(route); break;
      case 'cart': inner = C.cart(); break;
      case 'checkout': inner = C.checkout(); break;
      case 'order': inner = C.orderDone(route.param); break;
      case 'wishlist': inner = C.wishlist(); break;
      case 'account': inner = C.account(); break;
      case 'collections': inner = collectionsPage(); break;
      case 'journal': inner = journalPage(); break;
      case 'about': inner = aboutPage(); break;
      case 'contact': inner = contactPage(); break;
      default: inner = C.notFound();
    }
    return banner() + V.shell(route, inner);
  }

  V.bindShell(); C.bind();
  document.addEventListener('submit', function (e) {
    if (e.target.matches('[data-contact]')) {
      e.preventDefault();
      A.toast(A.state.lang === 'ar' ? 'تم إرسال رسالتك' : 'Message sent');
      e.target.reset();
    }
  });
  A.mount(render);
})();
