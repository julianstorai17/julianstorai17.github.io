/* ============================================================
   JULIAN STORAI — app.js
   Il motore del sito, uguale per tutte le pagine: header, menu, lingua,
   transizioni, scroll fluido, entrate animate e costruzione delle pagine.
   I contenuti NON si modificano qui ma in data.js.
   ============================================================ */
(function () {
  var root = document.documentElement, body = document.body;
  var PAGE = body.dataset.page;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MAIL = 'julianstorai17@gmail.com';
  var IG = 'https://www.instagram.com/justorai_/';
  var WA = 'https://wa.me/393349881727';

  /* ---------- strumenti ---------- */
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var bi = function (o) { return o ? '<span class="it">' + esc(o.it) + '</span><span class="en">' + esc(o.en) + '</span>' : ''; };
  var txt = function (v) { return v && typeof v === 'object' ? bi(v) : esc(v || ''); };
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var year = function (a) { return a && typeof a === 'object' ? bi(a) : esc(String(a || '').replace(/\s*→\s*$/, '')); };
  var cats = function (p) { return [].concat(p.cat); };
  var catObj = function (id) { return CATEGORIE.filter(function (c) { return c.id === id; })[0]; };
  var catLinks = function (p) { return cats(p).map(function (id) { return '<a class="ul" href="settore.html#' + id + '">' + bi(catObj(id)) + '</a>'; }).join(', '); };
  var catNames = function (p) { return cats(p).map(function (id) { return bi(catObj(id)); }).join(' / '); };
  var inCat = function (id) { return PROGETTI.filter(function (p) { return cats(p).indexOf(id) > -1; }); };
  var bySlug = function (s) { return PROGETTI.filter(function (p) { return p.slug === s; })[0]; };
  var shortName = function (p) { return p.cliente || p.titolo.split(' — ')[0]; };
  var count = function (n) { return n + ' ' + bi(n === 1 ? { it: 'lavoro', en: 'project' } : { it: 'lavori', en: 'projects' }); };
  var T = function (it, en) { return bi({ it: it, en: en }); };

  /* asterisco disegnato: tre aste, uguale su ogni dispositivo */
  var AST = '<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="currentColor"><rect x="42" y="0" width="16" height="100"/><rect x="42" y="0" width="16" height="100" transform="rotate(60 50 50)"/><rect x="42" y="0" width="16" height="100" transform="rotate(-60 50 50)"/></g></svg>';
  var ast = function (cls) { return '<i class="' + (cls || 'ast') + '" aria-hidden="true">' + AST + '</i>'; };
  var fillAst = function () { document.querySelectorAll('i.ast:empty, i.spin:empty').forEach(function (el) { el.innerHTML = AST; el.setAttribute('aria-hidden', 'true'); }); };

  var ARR = '<svg class="ico" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11.5M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';
  /* Instagram: il profilo di riferimento e, se c'è, il post */
  var IGICON = '<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.4" cy="6.6" r="1.2" fill="currentColor"/></svg>';
  var handle = function (url) { var m = /instagram\.com\/([^\/?#]+)/.exec(url || ''); return m ? '@' + m[1] : 'Instagram'; };
  var igAccount = function (p) { return p.account ? '<a class="ig" href="' + p.account + '" target="_blank" rel="noopener">' + IGICON + '<span class="ul">' + esc(handle(p.account)) + '</span> ↗</a>' : ''; };
  var igPost = function (p) { return p.post ? '<a class="ig" href="' + p.post + '" target="_blank" rel="noopener"><span class="ul">' + T('Vedi il post', 'See the post') + '</span> ↗</a>' : ''; };
  var pic = function (f, alt) { return f ? '<img src="img/works/' + f + '" alt="' + esc(alt || '') + '" loading="lazy">' : '<span class="ph">' + T('Immagini in arrivo', 'Images coming soon') + '</span>'; };
  var cover = function (list) { for (var i = 0; i < list.length; i++) if (list[i].img && list[i].img.length) return list[i].img[0]; return null; };

  /* ======================= CORNICE ======================= */
  var curtain = document.querySelector('.curtain');
  if (curtain) curtain.innerHTML = '<div class="cur-in"><p class="cur-t" aria-hidden="true"></p>' + ast('spin') + '</div>';

  var section = { lavori: 'lavori', settore: 'lavori', progetto: 'lavori', 'chi-sono': 'chi-sono', contatti: 'contatti' }[PAGE];
  var nav = [
    { href: 'lavori.html', page: 'lavori', t: { it: 'Lavori', en: 'Work' } },
    { href: 'chi-sono.html', page: 'chi-sono', t: { it: 'Chi sono', en: 'About' } },
    { href: 'contatti.html', page: 'contatti', t: { it: 'Contatti', en: 'Contact' } }
  ];
  body.insertAdjacentHTML('afterbegin',
    '<a class="skip" href="#top">' + T('Vai al contenuto', 'Skip to content') + '</a>' +
    '<i class="prog" aria-hidden="true"></i>' +
    '<header class="top grid"><a class="brand" href="./" aria-label="Julian Storai, home">Julian Storai' + ast() + '</a>' +
      '<nav class="nav" aria-label="Principale">' + nav.map(function (l, i) {
        return '<a href="' + l.href + '"' + (l.page === section ? ' aria-current="page"' : '') + '><b>' + pad(i + 1) + '</b><span class="ul">' + bi(l.t) + '</span></a>';
      }).join('') + '</nav>' +
      '<div class="top-right"><span class="clock">Prato <span id="clock">--:--</span></span>' +
        '<div class="lang" role="group" aria-label="Lingua / Language"><button type="button" data-lang="it" aria-pressed="true">IT</button><span class="grey">/</span><button type="button" data-lang="en" aria-pressed="false">EN</button></div>' +
        '<button class="burger" type="button" aria-expanded="false" aria-controls="menu">Menu</button></div></header>' +
    '<nav class="menu" id="menu" aria-label="Menu">' +
      [{ href: './', t: { it: 'Home', en: 'Home' } }].concat(nav).map(function (l, i) { return '<a href="' + l.href + '"><b>' + pad(i + 1) + '</b>' + bi(l.t) + '</a>'; }).join('') +
      '<p class="menu-sub">' + CATEGORIE.map(function (c) { return '<a href="settore.html#' + c.id + '">' + bi(c) + '</a>'; }).join('') + '</p>' +
    '</nav>');

  var ctaHost = document.querySelector('[data-cta]');
  if (ctaHost) {
    ctaHost.outerHTML = '<footer class="foot-cta grid">' +
      '<p class="lbl ln"><span>' + T('Contatti', 'Contact') + '</span><span class="grey">Prato, ' + T('Toscana', 'Tuscany') + '</span></p>' +
      (PAGE === 'contatti' ? '' :
        ('<a class="foot-big" href="contatti.html" aria-label="Hai un progetto? Scrivimi"><span class="foot-mq" data-mq="-1" aria-hidden="true">' + [0, 1].map(function () { return '<span class="mq-set giant">' + T('Hai un progetto?', 'Got a project?') + ast() + T('Scrivimi', 'Write me') + ast() + '</span>'; }).join('') + '</span></a>' +
        '<p class="foot-cta-row"><a class="btn solid" href="contatti.html">' + T('Scrivimi', 'Write me') + ' <i>' + ARR + '</i></a><a class="btn" href="' + WA + '" target="_blank" rel="noopener">WhatsApp <i>↗</i></a></p>')) +
      '<div class="foot-col"><span class="grey">Email</span><a href="mailto:' + MAIL + '"><span class="ul">' + MAIL + '</span></a><button class="copy" type="button" data-copy="' + MAIL + '">' + T('Copia indirizzo', 'Copy address') + '</button></div>' +
      '<div class="foot-col"><span class="grey">WhatsApp</span><a href="' + WA + '" target="_blank" rel="noopener"><span class="ul">+39 334 988 1727</span> ↗</a></div>' +
      '<div class="foot-col"><span class="grey">Instagram</span><a href="' + IG + '" target="_blank" rel="noopener"><span class="ul">@justorai_</span> ↗</a></div>' +
      '<div class="foot-col"><span class="grey">' + T('Settori', 'Sectors') + '</span>' + CATEGORIE.map(function (c) { return '<a href="settore.html#' + c.id + '"><span class="ul">' + bi(c) + '</span></a>'; }).join('') + '</div>' +
      '<div class="foot-end"><span>© 2026 Julian Storai</span><a href="#top" data-top>' + T('Torna su', 'Back to top') + ' ↑</a></div>' +
    '</footer>';
  }

  /* ======================= COMPONENTI ======================= */
  var main = document.querySelector('main');

  /* i 4 settori come schede cliccabili (home e chi sono) */
  function sectorCards(el) {
    if (!el) return;
    el.innerHTML = CATEGORIE.map(function (c, i) {
      var list = inCat(c.id), imgs = [];
      list.forEach(function (p) { p.img.forEach(function (f) { if (imgs.indexOf(f) < 0) imgs.push(f); }); });
      return '<li><a class="sc ln" href="settore.html#' + c.id + '" style="--d:' + (i * 90) + 'ms">' +
        '<span class="sc-top"><b>' + pad(i + 1) + '</b><i class="spin"></i></span>' +
        '<span class="sc-im" data-cycle>' + (imgs.length ? imgs.map(function (f, k) { return '<img' + (k === i % imgs.length ? ' class="on"' : '') + ' src="img/works/' + f + '" alt="" loading="lazy">'; }).join('') : '<span class="ph">' + T('In arrivo', 'Coming soon') + '</span>') + '</span>' +
        '<span class="sc-t">' + bi(c) + '</span>' +
        '<span class="sc-p">' + bi(c.testo) + '</span>' +
        '<span class="sc-go"><span>' + (list.length ? count(list.length) : T('In arrivo', 'Coming soon')) + '</span><span class="arr">' + ARR + '</span></span>' +
      '</a></li>';
    }).join('');
  }

  /* scheda di un lavoro (home e settori) */
  function workCard(p, i, from) {
    var url = 'progetto.html#' + p.slug;
    return '<article class="fc">' +
      '<a class="fc-im" href="' + url + '"' + (from ? ' data-from="' + from + '"' : '') + ' aria-label="' + esc(p.titolo) + '"><span class="reveal" style="--d:' + (i % 3 * 120) + 'ms">' + pic(p.img[0], p.titolo) +
        (p.img[1] ? '<img class="alt" src="img/works/' + p.img[1] + '" alt="" loading="lazy">' : '') + '</span>' +
        '<span class="go">' + T('Apri il progetto', 'Open project') + ' ' + ARR + '</span></a>' +
      '<div class="fc-cap ln" style="--d:' + (i % 3 * 120 + 150) + 'ms"><span class="n">' + pad(i + 1) + '</span><h3><a href="' + url + '"' + (from ? ' data-from="' + from + '"' : '') + '>' + esc(p.titolo) + '</a></h3><span class="yr">' + year(p.anno) + '</span></div>' +
      '<p class="fc-foot"><span>' + esc(p.cliente || '') + '</span>' + igAccount(p) + '</p>' +
    '</article>';
  }

  /* ======================= PAGINE ======================= */
  function renderHome() {
    sectorCards(document.getElementById('sectors'));
    document.getElementById('hero-sectors').innerHTML = CATEGORIE.map(function (c) { return '<li><a class="ul" href="settore.html#' + c.id + '">' + bi(c) + '</a></li>'; }).join('');
    var names = [];
    PROGETTI.forEach(function (p) { var n = shortName(p); if (names.indexOf(n) < 0) names.push(n); });
    var set = '<div class="ticker-set">' + names.map(function (n) { return '<span>' + esc(n) + '</span><i class="spin"></i>'; }).join('') + '</div>';
    document.getElementById('ticker').innerHTML = set + set;
    /* striscia di dettagli dai lavori: scorre da sola, ogni immagine apre il suo lavoro */
    var shots = [];
    PROGETTI.forEach(function (p) { p.img.forEach(function (f) { shots.push('<a href="progetto.html#' + p.slug + '" data-label="' + esc(p.titolo) + '"><img src="img/works/' + f + '" alt="' + esc(p.titolo) + '" loading="lazy"><span>' + esc(p.titolo) + '</span></a>'); }); });
    var row = '<div class="mq-set">' + shots.join('') + '</div>';
    document.getElementById('strip').innerHTML = row + row;
  }

  function renderLavori() {
    document.getElementById('count').textContent = pad(PROGETTI.length);
    document.getElementById('sectors').innerHTML = CATEGORIE.map(function (c, i) {
      var list = inCat(c.id);
      return '<a class="srow ln" href="settore.html#' + c.id + '" style="--d:' + (i * 80) + 'ms">' +
        '<span class="sr-n">' + pad(i + 1) + '</span>' +
        '<span class="sr-t">' + bi(c) + '<i class="ast"></i></span>' +
        '<span class="sr-p">' + bi(c.testo) + '<b>' + (list.length ? count(list.length) : T('In arrivo', 'Coming soon')) + '</b></span>' +
        '<span class="sr-th">' + list.filter(function (p) { return p.img.length; }).slice(0, 3).map(function (p) { return '<span><img src="img/works/' + p.img[0] + '" alt="" loading="lazy"></span>'; }).join('') + '</span>' +
        '<span class="sr-go">' + ARR + '</span></a>';
    }).join('');
    document.getElementById('index').innerHTML = PROGETTI.map(function (p, i) {
      return '<li><a class="ix ln" href="progetto.html#' + p.slug + '" style="--d:' + (i * 50) + 'ms">' +
        '<span class="ix-n">' + pad(i + 1) + '</span><span class="ix-t">' + esc(p.titolo) + '</span><span class="ix-c">' + catNames(p) + '</span><span class="ix-y">' + year(p.anno) + '</span><span class="ix-go">' + ARR + '</span></a></li>';
    }).join('');
  }

  function renderSettore() {
    var id = decodeURIComponent(location.hash.slice(1)), c = catObj(id) || CATEGORIE[0], list = inCat(c.id), ci = CATEGORIE.indexOf(c);
    document.title = c.it + ' — Julian Storai';
    main.innerHTML =
      '<header class="phead grid">' +
        '<p class="lbl crumbs ln"><a class="ul" href="lavori.html">' + T('Lavori', 'Work') + '</a><span class="grey">/</span><span>' + bi(c) + '</span></p>' +
        '<p class="meta sm ln"><b>' + pad(ci + 1) + '/' + pad(CATEGORIE.length) + '</b> ' + (list.length ? count(list.length) : T('In arrivo', 'Coming soon')) + '</p>' +
        '<h1 class="huge sec-title-big" data-split="chars">' + bi(c) + '<i class="ast"></i></h1>' +
        '<p class="intro-p mid fade">' + bi(c.testo) + '</p>' +
        '<nav class="switch fade" aria-label="' + esc('Settori') + '">' + CATEGORIE.map(function (o) {
          return '<a href="settore.html#' + o.id + '"' + (o.id === c.id ? ' aria-current="page"' : '') + '>' + bi(o) + ' <b>' + inCat(o.id).length + '</b></a>';
        }).join('') + '</nav>' +
      '</header>' +
      '<section class="sec grid" style="padding-top:clamp(40px,5vw,80px)">' +
        (list.length ? '<div class="feat">' + list.map(function (p, i) { return workCard(p, i, c.id); }).join('') + '</div>'
          : '<div class="empty ln"><p class="mid">' + T('I lavori di questo settore arrivano presto.', 'Projects in this sector are coming soon.') + '</p><a class="btn" href="contatti.html">' + T('Parliamone', "Let's talk") + ' <i>→</i></a></div>') +
      '</section>';
  }

  function renderProgetto() {
    var p = bySlug(decodeURIComponent(location.hash.slice(1))) || PROGETTI[0];
    var from = null; try { from = sessionStorage.getItem('js-from'); } catch (e) {}
    if (cats(p).indexOf(from) < 0) from = cats(p)[0];
    var c = catObj(from), list = inCat(from), k = list.indexOf(p);
    var prev = list[(k - 1 + list.length) % list.length], next = list[(k + 1) % list.length];
    document.title = p.titolo + ' — Julian Storai';

    var acts = p.attivita || [];
    var used = []; acts.forEach(function (a) { (a.img || []).forEach(function (f) { used.push(f); }); });
    var gallery = p.img.slice(1).filter(function (f) { return used.indexOf(f) < 0; });
    /* nella pagina del lavoro le immagini si vedono intere e ferme */
    var whole = function (f, alt, d) { return '<figure class="whole reveal still" style="--d:' + (d || 0) + 'ms"><img src="img/works/' + f + '" alt="' + esc(alt) + '" loading="lazy"></figure>'; };
    var para = function (l, a, b, cls) { return p.testo[l].slice(a, b).map(function (t) { return '<p class="' + l + (cls ? ' ' + cls : '') + '">' + esc(t) + '</p>'; }).join(''); };

    var meta = [];
    if (p.cliente) meta.push(['&nbsp;', esc(p.cliente)]);
    meta.push([T('Anno', 'Year'), year(p.anno)]);
    if (p.luogo) meta.push([T('Luogo', 'Place'), esc(p.luogo)]);
    meta.push([T('Settori', 'Sectors'), catLinks(p)]);
    if (p.account) meta.push(['Instagram', igAccount(p) + (p.post ? '<br>' + igPost(p) : '')]);

    main.innerHTML =
      '<section class="phead grid">' +
        '<p class="lbl crumbs ln"><a class="ul" href="lavori.html">' + T('Lavori', 'Work') + '</a><span class="grey">/</span><a class="ul" href="settore.html#' + c.id + '">' + bi(c) + '</a><span class="grey">/</span><span>' + esc(shortName(p)) + '</span></p>' +
        '<h1 class="huge" data-split="chars">' + esc(p.titolo) + '<i class="ast"></i></h1>' +
        '<div class="p-lead mid fade">' + para('it', 0, 1) + para('en', 0, 1) + '</div>' +
        '<dl class="p-meta">' + meta.map(function (m, j) { return '<div class="ln" style="--d:' + (j * 70) + 'ms"><dt>' + m[0] + '</dt><dd>' + m[1] + '</dd></div>'; }).join('') + '</dl>' +
        (p.img[0] ? '<div class="p-cover">' + whole(p.img[0], p.titolo, 150) + '</div>'
          : '<p class="p-noimg sm grey ln">' + T('Le immagini di questo lavoro arrivano presto.', 'Images for this project are coming soon.') + '</p>') +
      '</section>' +
      (p.testo.it.length > 1 ? '<section class="p-body grid"><p class="lbl ln"><b>—</b>' + T('Il progetto', 'The project') + '</p><div class="p-cols fade">' + para('it', 1, undefined, 'just') + para('en', 1, undefined, 'just') + '</div></section>' : '') +
      (acts.length ?
        '<section class="acts grid" aria-labelledby="acts-t">' +
          '<div class="acts-side"><div class="acts-sticky">' +
            '<p class="lbl ln"><b>(' + pad(acts.length) + ')</b><span id="acts-t">' + T('Cosa ho fatto', 'What I did') + '</span></p>' +
            '<ol class="acts-nav">' + acts.map(function (a, j) { return '<li><a href="#a' + j + '" data-act="' + j + '"><b>' + pad(j + 1) + '</b><span>' + bi(a.titolo) + '</span></a></li>'; }).join('') + '</ol>' +
            '<span class="acts-bar"><i></i></span>' +
          '</div></div>' +
          '<div class="acts-main">' + acts.map(function (a, j) {
            return '<article class="act ln" id="a' + j + '">' +
              '<p class="act-n">' + pad(j + 1) + ' / ' + pad(acts.length) + '</p>' +
              '<h2 class="big" data-split="chars">' + bi(a.titolo) + '</h2>' +
              '<p class="act-p just fade">' + bi(a.testo) + '</p>' +
              (a.img && a.img.length ? '<div class="p-grid">' + a.img.map(function (f, q) { return whole(f, p.titolo, q * 120); }).join('') + '</div>' : '') +
            '</article>';
          }).join('') + '</div>' +
        '</section>' : '') +
      (gallery.length ? '<section class="p-gal grid"><p class="lbl ln"><b>(' + pad(gallery.length) + ')</b>' + T('Altre immagini', 'More images') + '</p><div class="p-grid">' + gallery.map(function (f, j) { return whole(f, p.titolo + ' — ' + (j + 2), j % 2 * 120); }).join('') + '</div></section>' : '') +
      '<nav class="p-nav grid" aria-label="Altri lavori">' +
        '<p class="lbl ln"><span>' + T('Altri lavori in', 'More in') + ' ' + bi(c) + '</span><a class="ul" href="settore.html#' + c.id + '">' + T('Torna al settore', 'Back to sector') + '</a></p>' +
        (list.length > 1 ?
          '<a class="pn prev" href="progetto.html#' + prev.slug + '"><span class="sm grey">← ' + T('Precedente', 'Previous') + '</span><span class="big">' + esc(prev.titolo) + '</span></a>' +
          '<a class="pn next" href="progetto.html#' + next.slug + '"><span class="sm grey">' + T('Successivo', 'Next') + ' →</span><span class="big">' + esc(next.titolo) + '</span></a>'
          : '<a class="pn next" href="lavori.html"><span class="sm grey">' + T('Tutti i lavori', 'All work') + ' →</span><span class="big">' + T('Gli altri settori', 'Other sectors') + '</span></a>') +
      '</nav>';
  }

  function renderChiSono() {
    sectorCards(document.getElementById('sectors'));
    document.getElementById('timeline').innerHTML = PERCORSO.map(function (t, i) {
      return '<li class="ln' + (t.ora ? ' now' : '') + '" style="--d:' + (i * 60) + 'ms"><span class="yr">' + (t.anno ? txt(t.anno) : '—') + '</span><h3>' + txt(t.titolo) + '</h3><span class="sub">' + txt(t.sotto) + '</span><p>' + txt(t.testo) + '</p></li>';
    }).join('');
  }

  function render() {
    if (PAGE === 'home') renderHome();
    if (PAGE === 'lavori') renderLavori();
    if (PAGE === 'settore') renderSettore();
    if (PAGE === 'progetto') renderProgetto();
    if (PAGE === 'chi-sono') renderChiSono();
    fillAst();
  }
  render();

  /* ======================= ENTRATE ======================= */
  function split(el) {
    if (el.dataset.done) return; el.dataset.done = 1;
    var i = 0, mode = el.dataset.split;
    (function walk(node) {
      [].slice.call(node.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var frag = document.createDocumentFragment();
          c.nodeValue.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span'); w.className = 'w';
            (mode === 'chars' ? Array.from(part) : [part]).forEach(function (ch) { var s = document.createElement('span'); s.textContent = ch; s.style.setProperty('--i', i++); w.appendChild(s); });
            frag.appendChild(w);
          });
          c.parentNode.replaceChild(frag, c);
        } else if (c.nodeType === 1 && !c.classList.contains('ast')) { if (c.classList.contains('it') || c.classList.contains('en')) i = 0; walk(c); }
      });
    })(el);
  }
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (en) {
    en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -6% 0px' }) : null;
  /* l'asterisco resta attaccato all'ultima parola, non va mai a capo da solo */
  function glue(el) {
    el.querySelectorAll('.ast').forEach(function (a) {
      var prev = a.previousSibling;
      while (prev && prev.nodeType === 3 && !prev.nodeValue.trim()) prev = prev.previousSibling;
      if (prev && prev.nodeType === 1 && prev.classList.contains('w')) {
        var nw = document.createElement('span'); nw.className = 'nw';
        prev.parentNode.insertBefore(nw, prev); nw.appendChild(prev); nw.appendChild(a);
      }
    });
  }
  function arm() {
    document.querySelectorAll('[data-split]').forEach(function (el) { var fresh = !el.dataset.done; split(el); if (fresh) glue(el); });
    document.querySelectorAll('[data-split], .fade, .reveal, .ln').forEach(function (el) {
      if (el.dataset.armed) return; el.dataset.armed = 1;
      if (!io || reduce || el.closest('.hero')) { el.classList.add('in'); return; }
      io.observe(el);
    });
  }
  arm();

  /* ======================= LINGUA ======================= */
  function setLang(l) {
    root.classList.toggle('en', l === 'en'); root.lang = l;
    document.querySelectorAll('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === l)); });
    try { localStorage.setItem('js-lang', l); } catch (e) {}
  }
  try { if (localStorage.getItem('js-lang') === 'en') setLang('en'); } catch (e) {}
  document.addEventListener('click', function (e) { var b = e.target.closest('.lang button'); if (b) setLang(b.dataset.lang); });

  /* ora di Prato */
  var clock = document.getElementById('clock');
  function tick() { try { clock.textContent = new Intl.DateTimeFormat('it-IT', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Rome' }).format(new Date()); } catch (e) {} }
  if (clock) { tick(); setInterval(tick, 20000); }

  /* menu mobile */
  var burger = document.querySelector('.burger'), menu = document.getElementById('menu');
  function toggleMenu(open) { burger.setAttribute('aria-expanded', String(open)); menu.classList.toggle('open', open); burger.innerHTML = open ? T('Chiudi', 'Close') : 'Menu'; root.classList.toggle('menu-open', open); }
  burger.addEventListener('click', function () { toggleMenu(burger.getAttribute('aria-expanded') !== 'true'); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') toggleMenu(false); });

  /* copia email */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-copy]'); if (!b) return;
    var old = b.innerHTML;
    (navigator.clipboard ? navigator.clipboard.writeText(b.dataset.copy) : Promise.reject()).then(function () {
      b.innerHTML = T('Copiato ✓', 'Copied ✓');
    }, function () { b.innerHTML = b.dataset.copy; }).then(function () { setTimeout(function () { b.innerHTML = old; }, 1800); });
  });

  /* da quale settore arrivo: serve per "precedente / successivo" */
  document.addEventListener('click', function (e) { var a = e.target.closest('[data-from]'); if (a) try { sessionStorage.setItem('js-from', a.dataset.from); } catch (x) {} });

  /* ======================= SCROLL ======================= */
  var lenis = (!reduce && window.Lenis) ? new Lenis({ lerp: 0.1, smoothWheel: true }) : null;
  var sy = function () { return window.scrollY || 0; };
  function scrollToY(y) { if (lenis) lenis.scrollTo(y, { duration: 1.2 }); else window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' }); }
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-top]')) { e.preventDefault(); scrollToY(0); return; }
    var a = e.target.closest('[data-act]'); if (!a) return; e.preventDefault();
    var t = document.getElementById('a' + a.dataset.act);
    if (t) scrollToY(t.getBoundingClientRect().top + sy() - 90);
  });

  /* ======================= TRANSIZIONI ======================= */
  /* il pannello nero mostra il nome della pagina in cui stai entrando */
  var curT = curtain ? curtain.querySelector('.cur-t') : null;
  function label(text) {
    if (!curT) return;
    curT.innerHTML = Array.from(text).map(function (ch, i) { return ch === ' ' ? ' ' : '<span style="--i:' + i + '">' + esc(ch) + '</span>'; }).join('');
  }
  function linkLabel(a) {
    var t = a.dataset.label || a.getAttribute('aria-label') || a.innerText || '';
    t = t.replace(/[→↗←↑↓]/g, '').replace(/\s+/g, ' ').trim();
    if (/^(home)?$/i.test(t) || a.classList.contains('brand')) t = 'Julian Storai';
    return t.length > 42 ? t.slice(0, 40) + '…' : t;
  }
  var first = true;
  try { first = !sessionStorage.getItem('js-seen'); sessionStorage.setItem('js-seen', '1'); } catch (e) {}
  var incoming = null; try { incoming = sessionStorage.getItem('js-label'); sessionStorage.removeItem('js-label'); } catch (e) {}
  label(first ? 'Julian Storai' : (incoming || ''));
  root.classList.add(first ? 'first' : 'next');
  requestAnimationFrame(function () {
    root.classList.add('cur-on');
    setTimeout(function () { root.classList.remove('is-entering'); }, reduce ? 0 : (first ? 1300 : 650));
    setTimeout(function () { root.classList.remove('cur-on', 'first', 'next'); }, reduce ? 0 : (first ? 2200 : 1500));
  });
  window.addEventListener('pageshow', function (e) { if (e.persisted) root.classList.remove('is-leaving', 'is-entering', 'cur-on'); });

  function shutter(text, then) {
    label(text); root.classList.remove('cur-on');
    root.classList.add('is-leaving');
    requestAnimationFrame(function () { root.classList.add('cur-on'); });
    setTimeout(then, reduce ? 0 : 700);
  }
  var pending = '';
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]'); if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
    var href = a.getAttribute('href');
    if (/^(mailto:|tel:|https?:|#)/.test(href)) return;
    pending = linkLabel(a);
    if (PAGE === 'progetto' && /^progetto\.html#/.test(href)) return;   // stesso tipo di pagina: cambia solo il contenuto
    if (PAGE === 'settore' && /^settore\.html#/.test(href)) return;
    e.preventDefault(); toggleMenu(false);
    try { sessionStorage.setItem('js-label', pending); } catch (x) {}
    shutter(pending, function () { location.href = href; });
  });

  /* settore e progetto cambiano con l'indirizzo (#...) senza ricaricare */
  if (PAGE === 'settore' || PAGE === 'progetto') window.addEventListener('hashchange', function () {
    var h = decodeURIComponent(location.hash.slice(1));
    if (PAGE === 'settore' ? !catObj(h) : !bySlug(h)) return;
    shutter(pending || (PAGE === 'settore' ? catObj(h).it : bySlug(h).titolo), function () {
      render(); arm(); collect(); window.scrollTo(0, 0); if (lenis) lenis.scrollTo(0, { immediate: true });
      root.classList.remove('is-leaving');
      setTimeout(function () { root.classList.remove('cur-on'); }, 800);
      pending = '';
    });
  });

  /* immagini dei settori che cambiano da sole */
  if (!reduce) setInterval(function () {
    document.querySelectorAll('[data-cycle]').forEach(function (box, n) {
      var imgs = box.querySelectorAll('img'); if (imgs.length < 2) return;
      var on = box.querySelector('img.on'), k = [].indexOf.call(imgs, on);
      setTimeout(function () { on.classList.remove('on'); imgs[(k + 1) % imgs.length].classList.add('on'); }, n * 350);
    });
  }, 3200);

  var speedEls, spins, acts, actLinks, actBar, mqs, top = document.querySelector('.top'), lastY = 0, vel = 0;
  var prog = document.querySelector('.prog'), hn = [].slice.call(document.querySelectorAll('.hero-name > span'));
  function collect() {
    speedEls = [].slice.call(document.querySelectorAll('[data-speed]'));
    spins = [].slice.call(document.querySelectorAll('.spin:not(.curtain .spin), .hero-name .ast, .phead h1 .ast, .foot-mq .ast'));
    acts = [].slice.call(document.querySelectorAll('.act'));
    actLinks = [].slice.call(document.querySelectorAll('[data-act]'));
    actBar = document.querySelector('.acts-bar i');
    mqs = [].slice.call(document.querySelectorAll('[data-mq]')).map(function (el) { return { el: el, x: 0, dir: +el.dataset.mq || 1, hover: false }; });
    mqs.forEach(function (m) { m.el.addEventListener('mouseenter', function () { m.hover = true; }); m.el.addEventListener('mouseleave', function () { m.hover = false; }); });
  }
  collect();

  function frame(t) {
    if (lenis) lenis.raf(t);
    var y = sy(), vh = window.innerHeight;
    vel += ((y - lastY) - vel) * 0.12;
    if (top) top.classList.toggle('hide', y > 200 && y > lastY + 1 && !menu.classList.contains('open'));
    lastY = y;
    if (prog) prog.style.scale = Math.min(1, y / Math.max(1, document.documentElement.scrollHeight - vh)).toFixed(4) + ' 1';
    /* il nome si apre scorrendo */
    if (hn.length && !reduce && y < vh * 1.5) { hn[0].style.translate = (-y * 0.16).toFixed(1) + 'px 0'; if (hn[1]) hn[1].style.translate = (y * 0.16).toFixed(1) + 'px 0'; }
    /* asterischi che girano */
    spins.forEach(function (el, n) { el.style.rotate = ((n % 2 ? -1 : 1) * (y * 0.12 + t * 0.02)).toFixed(1) + 'deg'; });
    /* parallasse (non nelle immagini dei lavori, che restano ferme) */
    if (!reduce) speedEls.forEach(function (el) {
      var r = el.getBoundingClientRect(); if (r.bottom < -200 || r.top > vh + 200) return;
      el.style.translate = '0 ' + ((r.top + r.height / 2 - vh / 2) * -parseFloat(el.dataset.speed)).toFixed(1) + 'px';
    });
    /* nastri continui: accelerano se scorri, rallentano sotto il mouse */
    if (!reduce) mqs.forEach(function (m) {
      var set = m.el.firstElementChild; if (!set) return;
      var w = set.offsetWidth; if (!w) return;
      var sp = (m.hover ? 0.25 : 0.8) + Math.min(12, Math.abs(vel) * 0.22);
      m.x -= sp * m.dir;
      if (m.x <= -w) m.x += w; if (m.x > 0) m.x -= w;
      m.el.style.transform = 'translate3d(' + m.x.toFixed(1) + 'px,0,0)';
    });
    /* "cosa ho fatto": evidenzia la voce che stai leggendo */
    if (acts.length) {
      var cur = 0;
      acts.forEach(function (a, j) { if (a.getBoundingClientRect().top < vh * 0.3) cur = j; });
      actLinks.forEach(function (l, j) { l.classList.toggle('on', j === cur); });
      if (actBar) {
        var f = acts[0].getBoundingClientRect(), l2 = acts[acts.length - 1].getBoundingClientRect();
        actBar.style.scale = '1 ' + Math.min(1, Math.max(0, (vh * 0.3 - f.top) / Math.max(1, l2.bottom - f.top))).toFixed(3);
      }
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
