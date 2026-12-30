/* Shared code for the design preview: state, language, theme, page chrome.
   Everything runs in the browser. Nothing is sent anywhere. */
(function () {
  'use strict';
  var D = window.FB_DATA;
  var KEY = 'fb_proto_v1';
  var body = document.body;
  var ROOT = body.getAttribute('data-root') || '';
  var AREA = body.getAttribute('data-area') || 'start';

  /* ---------- state (kept in this browser only) ---------- */
  function fresh() {
    return { theme: 'classic', lang: 'en', cart: {}, orders: JSON.parse(JSON.stringify(D.orders)),
      stock: {}, extra: [], sales: [], chat: [], seq: 1024, last: null };
  }
  function read(raw) {
    try { var s = JSON.parse(raw); if (s && s.orders && s.cart) return s; } catch (e) { /* ignore */ }
    return null;
  }
  function load() {
    var raw = null;
    try { raw = window.localStorage.getItem(KEY); } catch (e) { /* storage blocked */ }
    if (!raw && window.name && window.name.indexOf(KEY) === 0) raw = window.name.slice(KEY.length);
    return (raw && read(raw)) || fresh();
  }
  var S = load();
  function save() {
    var raw = JSON.stringify(S);
    try { window.localStorage.setItem(KEY, raw); } catch (e) { /* storage blocked */ }
    try { window.name = KEY + raw; } catch (e) { /* ignore */ }
  }
  function mergeExtra() {
    (S.extra || []).forEach(function (b) {
      if (!D.books.some(function (x) { return x.id === b.id; })) D.books.unshift(b);
    });
  }
  mergeExtra();
  document.documentElement.setAttribute('data-theme', S.theme);
  var LANG = AREA === 'store' ? S.lang : 'en';
  document.documentElement.setAttribute('lang', LANG);

  /* ---------- small helpers ---------- */
  function h(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function qs(n) { return new URLSearchParams(window.location.search).get(n); }
  function num(n) { return Number(n).toLocaleString('en-US'); }
  function fmt(n) { return (LANG === 'ta' ? 'ரூ ' : 'Rs ') + num(n); }
  function link(p) { return ROOT + p; }

  var I = {};
  function L(o) { Object.keys(o).forEach(function (k) { I[k] = o[k]; }); }
  function t(k) {
    var v = I[k];
    var s = v ? (LANG === 'ta' && v[1] ? v[1] : v[0]) : k;
    for (var i = 1; i < arguments.length; i++) s = s.split('{' + (i - 1) + '}').join(arguments[i]);
    return s;
  }

  var IC = {
    cart: '<path d="M3 4h2l2.4 11h10.2L20 7H6.2"/><circle cx="9" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/>',
    home: '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    bill: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/>',
    box: '<path d="M4 8 12 4l8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8"/>',
    cam: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    scan: '<path d="M4 6v12M7 6v12M10 6v12M13 6v12M16 6v12M20 6v12"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    truck: '<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z"/><circle cx="7.5" cy="17.5" r="1.6"/><circle cx="17.5" cy="17.5" r="1.6"/>',
    book: '<path d="M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13c-3-.5-6 0-8 1.5zM12 6v13"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    send: '<path d="M4 12 20 4l-4 16-4-6z"/>',
    person: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c1-4 4-6 7-6s6 2 7 6"/>',
    phone: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>'
  };
  function icon(n) {
    return '<svg class="ic" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" ' +
      'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IC[n] + '</svg>';
  }

  /* ---------- books, stock, cart ---------- */
  function book(id) { return D.books.find(function (b) { return b.id === id; }); }
  function title(b) { return LANG === 'ta' && b.tt ? b.tt : b.t; }
  function author(b) { return LANG === 'ta' && b.at ? b.at : b.a; }
  function secName(id) {
    var s = D.sections.find(function (x) { return x.id === id; });
    return s ? (LANG === 'ta' ? s.ta : s.en) : '';
  }
  function stockOf(b) { return S.stock[b.id] != null ? S.stock[b.id] : b.stock; }
  function setStock(b, n) { S.stock[b.id] = Math.max(0, n); }
  function cover(b, cls) {
    return '<div class="cover ' + (cls || '') + '" style="--h:' + b.hue + '" aria-hidden="true"><div class="cover-in">' +
      '<span class="cover-t">' + h(title(b)) + '</span><span class="cover-a">' + h(author(b)) + '</span></div>' +
      '<span class="cover-tag">' + t('sample') + '</span></div>';
  }
  function cartLines() {
    return Object.keys(S.cart).map(function (id) { return { b: book(id), q: S.cart[id] }; })
      .filter(function (l) { return l.b && l.q > 0; });
  }
  function cartCount() { return cartLines().reduce(function (a, l) { return a + l.q; }, 0); }
  function cartTotal() { return cartLines().reduce(function (a, l) { return a + l.b.price * l.q; }, 0); }
  function updateBadge() {
    var el = document.getElementById('cartBadge');
    if (el) el.textContent = cartCount();
  }
  function addToCart(id, n, quiet) {
    var b = book(id);
    if (!b) return false;
    var have = S.cart[id] || 0;
    var max = stockOf(b);
    if (have + (n || 1) > max) { toast(t('noMore', max)); return false; }
    S.cart[id] = have + (n || 1);
    save();
    updateBadge();
    if (!quiet) toast(t('added', title(b)));
    return true;
  }

  /* ---------- orders ---------- */
  var STATUS = ['new', 'confirmed', 'packed', 'posted', 'delivered'];
  function flow(o) { return o.delivery === 'pickup' ? ['new', 'confirmed', 'packed', 'delivered'] : STATUS; }
  function order(id) {
    var want = String(id || '').toUpperCase().replace(/\s/g, '');
    return S.orders.find(function (o) { return o.id === want; });
  }
  function orderItemsTotal(o) { return o.items.reduce(function (a, i) { return a + i.price * i.q; }, 0); }
  function orderTotal(o) { return orderItemsTotal(o) + (o.fee || 0); }
  function stLabel(o, st) {
    if (o && o.delivery === 'pickup' && st === 'packed') return t('st_ready');
    if (o && o.delivery === 'pickup' && st === 'delivered') return t('st_collected');
    return t('st_' + st);
  }
  /* When each step happened. Sample orders get times worked back from "minutes ago". */
  function stamp(o, st) {
    if (o.log && o.log[st]) return o.log[st];
    var f = flow(o), cur = f.indexOf(o.status), i = f.indexOf(st);
    if (i < 0 || i > cur || o.mins == null) return null;
    var start = Date.now() - o.mins * 60000;
    return start + Math.round((o.mins * 60000) * (i / (cur + 1)));
  }
  function when(ts) {
    if (!ts) return '';
    return new Date(ts).toLocaleString(LANG === 'ta' ? 'ta-LK' : 'en-GB',
      { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
  }
  /* The message the customer gets at each step, in the language they ordered in. */
  function waText(o, st) {
    var ta = o.lang === 'ta', n = o.id, url = 'fathimabooks.example/track/' + n;
    if (st === 'new') {
      return ta ? 'பாத்திமா புக்ஸ்: உங்கள் ஆர்டர் ' + n + ' கிடைத்தது. மொத்தம் ரூ ' + num(orderTotal(o)) + '. நிலையை அறிய: ' + url
        : 'Fathima Books: we have your order ' + n + '. Total Rs ' + num(orderTotal(o)) + '. Track it: ' + url;
    }
    if (st === 'confirmed') {
      return ta ? 'உங்கள் ஆர்டர் ' + n + ' உறுதிசெய்யப்பட்டது. நாங்கள் அதைத் தயார் செய்கிறோம்.'
        : 'Your order ' + n + ' is confirmed. We are getting it ready.';
    }
    if (st === 'packed') {
      if (o.delivery === 'pickup') {
        return ta ? 'உங்கள் ஆர்டர் ' + n + ' தயாராக உள்ளது. ஏறாவூர் கடையில் பெற்றுக்கொள்ளலாம்.'
          : 'Your order ' + n + ' is ready. You can collect it at our Eravur shop.';
      }
      return ta ? 'உங்கள் ஆர்டர் ' + n + ' பொதி செய்யப்பட்டது. இன்று தபாலில் அனுப்பப்படும்.'
        : 'Your order ' + n + ' is packed and goes to the post office today.';
    }
    if (st === 'posted') {
      return ta ? 'உங்கள் ஆர்டர் ' + n + ' தபாலில் அனுப்பப்பட்டது. கண்காணிப்பு இலக்கம்: ' + (o.track || '') + '. நிலையை அறிய: ' + url
        : 'Your order ' + n + ' has been posted. Tracking number: ' + (o.track || '') + '. Track it: ' + url;
    }
    return ta ? 'உங்கள் ஆர்டர் ' + n + ' உங்களிடம் சேர்ந்துவிட்டது. நன்றி! ஏதேனும் சிக்கல் இருந்தால் இந்தச் செய்திக்குப் பதிலளியுங்கள்.'
      : 'Your order ' + n + ' has reached you. Thank you! If anything is wrong, reply to this message.';
  }
  function waBubble(text, label) {
    return '<div class="wa"><div class="wa-h">' + icon('chat') + ' ' + h(label || 'WhatsApp') + '</div>' +
      '<div class="wa-b">' + h(text) + '</div></div>';
  }

  /* ---------- actions, toast, sheet ---------- */
  var acts = {};
  function on(name, fn) { acts[name] = fn; }
  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-act]') : null;
    if (!el) return;
    var fn = acts[el.getAttribute('data-act')];
    if (fn) { e.preventDefault(); fn(el, e); }
  });
  document.addEventListener('submit', function (e) {
    var name = e.target.getAttribute('data-submit');
    if (name && acts[name]) { e.preventDefault(); acts[name](e.target, e); }
  });
  var toastTimer;
  function toast(msg) {
    var el = document.getElementById('toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast'; el.className = 'toast'; el.setAttribute('role', 'status');
      body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2800);
  }
  function sheet(html, cls) {
    var s = document.getElementById('sheet');
    s.innerHTML = '<div class="sheet-bg" data-act="sheetClose"></div><div class="sheet ' + (cls || '') +
      '" role="dialog" aria-modal="true">' + html + '</div>';
    body.classList.add('has-sheet');
  }
  function sheetClose() {
    var s = document.getElementById('sheet');
    if (s) s.innerHTML = '';
    body.classList.remove('has-sheet');
  }
  on('sheetClose', sheetClose);
  on('mock', function (el) { toast(el.getAttribute('data-msg') || t('mock')); });
  on('theme', function (el) {
    S.theme = el.getAttribute('data-v');
    save();
    document.documentElement.setAttribute('data-theme', S.theme);
    Array.prototype.forEach.call(document.querySelectorAll('[data-act="theme"]'), function (b) {
      b.classList.toggle('on', b.getAttribute('data-v') === S.theme);
    });
  });
  on('lang', function (el) { S.lang = el.getAttribute('data-v'); save(); window.location.reload(); });
  on('add', function (el) { addToCart(el.getAttribute('data-id'), 1); });
  on('reset', function () {
    try { window.localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
    window.name = '';
    window.location.reload();
  });

  /* ---------- shared words ---------- */
  L({
    strip: ['Design preview, not a real shop. Nothing you enter is saved or sent.',
      'வடிவமைப்பு முன்னோட்டம், உண்மையான கடை அல்ல. எதுவும் சேமிக்கப்படாது.'],
    startHere: ['Start here', 'தொடக்கப் பக்கம்'],
    theme: ['Look', 'தோற்றம்'], classic: ['Classic', 'கிளாசிக்'], modern: ['Modern', 'நவீனம்'],
    sample: ['sample cover', 'மாதிரி அட்டை'],
    search: ['Search', 'தேடு'], searchPh: ['Search books, authors, grade', 'நூல், ஆசிரியர், தரம்'],
    track: ['Track order', 'ஆர்டர் நிலை'], cart: ['Cart', 'கூடை'],
    added: ['Added to cart: {0}', 'கூடையில் சேர்க்கப்பட்டது: {0}'],
    noMore: ['Only {0} in stock', 'கையிருப்பில் {0} மட்டுமே உள்ளது'],
    mock: ['The real shop would do this. The preview only shows it.', 'உண்மையான கடையில் இது செயல்படும். இது முன்னோட்டம் மட்டுமே.'],
    waMock: ['In the real shop this opens WhatsApp with the shop.', 'உண்மையான கடையில் இது கடையின் வாட்ஸ்அப்பைத் திறக்கும்.'],
    helperBtn: ['Ask the book helper', 'நூல் உதவியாளர்'],
    st_new: ['Order received', 'ஆர்டர் கிடைத்தது'], st_confirmed: ['Confirmed', 'உறுதிசெய்யப்பட்டது'],
    st_packed: ['Packed', 'பொதி செய்யப்பட்டது'], st_posted: ['Posted', 'தபாலில் அனுப்பப்பட்டது'],
    st_delivered: ['Delivered', 'கிடைத்துவிட்டது'], st_ready: ['Ready to collect', 'பெற்றுக்கொள்ளத் தயார்'],
    st_collected: ['Collected', 'பெற்றுக்கொள்ளப்பட்டது'],
    f_about: ['Books, school supplies and Islamic titles from our shop in Eravur.',
      'ஏறாவூரில் உள்ள எங்கள் கடையிலிருந்து நூல்கள், பாடசாலைப் பொருட்கள், இஸ்லாமிய நூல்கள்.'],
    f_pay: ['Cash on delivery, card or bank transfer', 'பொருள் கிடைத்ததும் பணம், அட்டை அல்லது வங்கிப் பரிமாற்றம்'],
    f_del: ['Delivery across Sri Lanka by post', 'இலங்கை முழுவதும் தபால் மூலம் விநியோகம்'],
    f_wa: ['Order on WhatsApp', 'வாட்ஸ்அப்பில் ஆர்டர் செய்ய'],
    f_install: ['Add this shop to your phone\'s home screen', 'இந்தக் கடையை உங்கள் கைபேசியின் முகப்புத் திரையில் சேர்க்க']
  });

  /* ---------- page chrome ---------- */
  function seg(act, items, cur, label) {
    return '<span class="seg" role="group" aria-label="' + h(label) + '">' + items.map(function (it) {
      return '<button type="button" data-act="' + act + '" data-v="' + it[0] + '" class="' + (cur === it[0] ? 'on' : '') + '">' + it[1] + '</button>';
    }).join('') + '</span>';
  }
  function strip() {
    return '<div class="strip"><div class="wrap strip-in"><span class="strip-msg">' + t('strip') + '</span>' +
      '<span class="strip-ctl">' +
      (AREA === 'start' || document.body.getAttribute('data-only') ? '' : '<a href="' + link('index.html') + '">' + t('startHere') + '</a>') +
      seg('theme', [['classic', t('classic')], ['modern', t('modern')]], S.theme, t('theme')) +
      (AREA === 'store' ? seg('lang', [['en', 'EN'], ['ta', 'தமிழ்']], S.lang, 'Language') : '') +
      '</span></div></div>';
  }
  function brand(href, extra) {
    return '<a class="brand" href="' + href + '"><span class="brand-en">Fathima Books</span>' +
      '<span class="brand-ta">பாத்திமா புக்ஸ்</span>' + (extra || '') + '</a>';
  }
  function storeChrome(inner, opts) {
    opts = opts || {};
    var secs = D.sections.map(function (s) {
      return '<a class="navlink ' + (opts.sec === s.id ? 'on' : '') + '" href="' + link('store/list.html?section=' + s.id) + '">' +
        h(LANG === 'ta' ? s.ta : s.en) + '</a>';
    }).join('');
    return strip() +
      '<header class="hdr"><div class="wrap hdr-in">' + brand(link('store/home.html')) +
      '<form class="search" action="' + link('store/list.html') + '" method="get" role="search">' +
      '<input name="q" type="search" placeholder="' + h(t('searchPh')) + '" aria-label="' + h(t('search')) + '" value="' + h(opts.q || '') + '">' +
      '<button class="btn primary" type="submit" aria-label="' + h(t('search')) + '">' + icon('search') + '</button></form>' +
      '<nav class="hdr-links"><a href="' + link('store/track.html') + '">' + icon('truck') + '<span>' + t('track') + '</span></a>' +
      '<a href="' + link('store/cart.html') + '">' + icon('cart') + '<span>' + t('cart') + '</span><span class="badge" id="cartBadge">' + cartCount() + '</span></a></nav>' +
      '</div><div class="wrap"><nav class="nav" aria-label="Sections">' + secs + '</nav></div></header>' +
      '<main class="wrap main">' + inner + '</main>' +
      '<footer class="ftr"><div class="wrap ftr-in"><div>' + brand(link('store/home.html')) + '<p>' + t('f_about') + '</p></div>' +
      '<ul><li>' + t('f_pay') + '</li><li>' + t('f_del') + '</li>' +
      '<li><a href="#" data-act="mock" data-msg="' + h(t('waMock')) + '">' + t('f_wa') + '</a></li>' +
      '<li><a href="#" data-act="mock">' + t('f_install') + '</a></li></ul></div></footer>' +
      (opts.noHelper ? '' : '<button type="button" class="fab" data-act="helperOpen">' + icon('chat') + '<span>' + t('helperBtn') + '</span></button>') +
      '<div id="sheet"></div>';
  }
  function shopChrome(inner, active, heading, back) {
    var tabs = [['today', 'Today', 'today.html', 'home'], ['orders', 'Orders', 'orders.html', 'list'],
      ['add', 'Add book', 'add-book.html', 'plus'], ['counter', 'Counter', 'counter.html', 'bill'],
      ['stock', 'Stock-in', 'stock-in.html', 'box']];
    return strip() +
      '<header class="shopbar"><div class="wrap shopbar-in">' +
      brand(link('shop/today.html'), '<span class="brand-tag">Shop</span>') +
      '<span class="who">' + icon('person') + ' Shopkeeper</span></div></header>' +
      '<main class="wrap main shopmain">' +
      (back ? '<a class="back" href="' + back[0] + '">&larr; ' + h(back[1]) + '</a>' : '') +
      (heading ? '<h1 class="h1">' + heading + '</h1>' : '') + inner + '</main>' +
      '<nav class="tabs" aria-label="Shop screens">' + tabs.map(function (x) {
        return '<a class="tab ' + (active === x[0] ? 'on' : '') + '" href="' + link('shop/' + x[2]) + '">' + icon(x[3]) + '<span>' + x[1] + '</span></a>';
      }).join('') + '</nav><div id="sheet"></div>';
  }
  function mount(html) { document.getElementById('app').innerHTML = html; }

  /* ---------- start page ---------- */
  function startPage() {
    var s = 'store/', k = 'shop/';
    function li(href, label, note) {
      return '<li><a href="' + href + '">' + label + '</a>' + (note ? '<span>' + note + '</span>' : '') + '</li>';
    }
    mount(strip() +
      '<main class="wrap main start"><header class="start-h">' + brand('index.html') +
      '<h1 class="h1">Design preview</h1>' +
      '<p class="lead">This is a clickable design for the new Fathima Books website and shop screens. It is not the real system. ' +
      'The books, prices and orders are samples, the covers are drawn placeholders, and nothing you type is saved or sent.</p></header>' +

      '<section class="panel"><h2>Pick a look</h2><p>The same screens come in two looks. Try both and tell us which you prefer.</p>' +
      '<p>' + seg('theme', [['classic', 'Classic'], ['modern', 'Modern']], S.theme, 'Look') + '</p>' +
      '<p class="hint">Classic uses warm paper tones and serif headings. Modern is white with one accent colour. ' +
      'The customer screens also switch between English and Tamil, at the top of each page.</p></section>' +

      '<section class="panel"><h2>Five things to try</h2><ol class="try">' +
      li(s + 'home.html', 'Buy a book as a customer', 'Home, book page, cart, checkout, order placed.') +
      li(s + 'list.html?q=ponniyin+selvan', 'Search the way people type', 'Try "ponniyin selvan", "sience grade 8" or a title in Tamil letters.') +
      li(s + 'helper.html', 'Ask the book helper', 'Try "grade 8 science books" or "a gift for a ten-year-old".') +
      li(k + 'order.html?id=FB-1023', 'Move an order forward as the shopkeeper', 'Tap the status, see the message the customer gets, then open the customer\'s track page.') +
      li(k + 'add-book.html', 'Add a book in under a minute', 'Then make a bill at the counter and take in stock from a supplier bill.') +
      '</ol></section>' +

      '<section class="panel"><h2>What to tell us</h2><ul class="tell">' +
      '<li>Which look you prefer, Classic or Modern.</li>' +
      '<li>Any screen that was confusing, or took too many taps.</li>' +
      '<li>Anything missing that the shop needs every day.</li>' +
      '<li>Tamil wording that reads wrong, and the right Tamil spelling of the shop name.</li></ul></section>' +

      '<section class="cols2"><div class="panel"><h2>Customer screens</h2><ul class="links">' +
      li(s + 'home.html', 'Home') + li(s + 'list.html?section=school', 'Section and search results') +
      li(s + 'book.html?id=s3', 'Book page') + li(s + 'cart.html', 'Cart') + li(s + 'checkout.html', 'Checkout') +
      li(s + 'placed.html', 'Order placed') + li(s + 'track.html?id=FB-1020', 'Track order') +
      li(s + 'helper.html', 'Book helper chat') + '</ul></div>' +
      '<div class="panel"><h2>Shop screens</h2><ul class="links">' +
      li(k + 'today.html', 'Today') + li(k + 'add-book.html', 'Add book') + li(k + 'orders.html', 'Orders') +
      li(k + 'order.html?id=FB-1023', 'Order detail') + li(k + 'counter.html', 'Counter billing') +
      li(k + 'stock-in.html', 'Stock-in from a supplier bill') + '</ul></div></section>' +

      '<p class="hint center">Changes you make in the preview stay in this browser only. ' +
      '<button type="button" class="linkbtn" data-act="reset">Reset the preview</button></p></main>');
  }

  /* ---------- shared across pages ---------- */
  window.addEventListener('storage', function (e) {
    if (e.key !== KEY || !e.newValue) return;
    var n = read(e.newValue);
    if (!n) return;
    Object.keys(S).forEach(function (k2) { delete S[k2]; });
    Object.keys(n).forEach(function (k2) { S[k2] = n[k2]; });
    mergeExtra();
    updateBadge();
    if (FB.onSync) FB.onSync();
  });
  window.addEventListener('error', function (e) {
    var box = document.createElement('pre');
    box.className = 'errbox';
    box.textContent = 'Preview error: ' + (e.message || e) + (e.filename ? ' (' + e.filename.split('/').pop() + ':' + e.lineno + ')' : '');
    body.insertBefore(box, body.firstChild);
  });

  var FB = window.FB = {
    D: D, S: S, AREA: AREA, save: save, h: h, qs: qs, num: num, fmt: fmt, link: link, L: L, t: t, icon: icon,
    lang: function () { return LANG; },
    book: book, title: title, author: author, secName: secName, stockOf: stockOf, setStock: setStock, cover: cover,
    cartLines: cartLines, cartCount: cartCount, cartTotal: cartTotal, addToCart: addToCart, updateBadge: updateBadge,
    STATUS: STATUS, flow: flow, order: order, orderItemsTotal: orderItemsTotal, orderTotal: orderTotal,
    stLabel: stLabel, stamp: stamp, when: when, waText: waText, waBubble: waBubble,
    on: on, toast: toast, sheet: sheet, sheetClose: sheetClose,
    storeChrome: storeChrome, shopChrome: shopChrome, mount: mount, pages: {}, onSync: null
  };

  document.addEventListener('DOMContentLoaded', function () {
    var page = body.getAttribute('data-page');
    if (page === 'start') startPage();
    else if (FB.pages[page]) FB.pages[page]();
  });
})();
