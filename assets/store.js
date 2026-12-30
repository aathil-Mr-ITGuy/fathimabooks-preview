/* Customer screens of the design preview. */
(function () {
  'use strict';
  const FB = window.FB, D = FB.D, S = FB.S, h = FB.h, t = FB.t, fmt = FB.fmt, link = FB.link, icon = FB.icon;
  const title = FB.title, author = FB.author;

  FB.L({
    hero_t: ['Your bookshop in Eravur, now online', 'ஏறாவூரின் புத்தகக் கடை, இப்போது இணையத்திலும்'],
    hero_s: ['School books, Islamic titles, Tamil and English reading, and stationery. Delivered across Sri Lanka, or collect at the shop.',
      'பாடசாலை நூல்கள், இஸ்லாமிய நூல்கள், தமிழ் மற்றும் ஆங்கில வாசிப்பு நூல்கள், எழுதுபொருட்கள். இலங்கை முழுவதும் விநியோகம்; அல்லது கடையில் பெற்றுக்கொள்ளலாம்.'],
    sections_h: ['Browse by section', 'பிரிவு வாரியாகப் பார்க்க'],
    new_h: ['New arrivals', 'புதிய வரவுகள்'], best_h: ['Best sellers', 'அதிகம் விற்பனையாகுபவை'], seeAll: ['See all', 'அனைத்தையும் பார்க்க'],
    list_h: ['School lists', 'பாடசாலைப் பட்டியல்கள்'],
    list_p: ['Add a grade\'s whole book list to your cart in one tap. Or send us a photo of the list from school and we fill the cart for you.',
      'ஒரு தரத்தின் முழு நூல் பட்டியலையும் ஒரே தட்டலில் கூடையில் சேர்க்கலாம். அல்லது பாடசாலை தந்த பட்டியலின் படத்தை அனுப்புங்கள்; நாங்கள் கூடையை நிரப்புவோம்.'],
    list_btn: ['Add the Grade 8 list (2 books)', 'தரம் 8 பட்டியலைச் சேர் (2 நூல்கள்)'],
    list_photo: ['Send a photo of the list', 'பட்டியலின் படத்தை அனுப்ப'],
    listAdded: ['Grade 8 list added to your cart', 'தரம் 8 பட்டியல் கூடையில் சேர்க்கப்பட்டது'],
    req_h: ['Can\'t find a book?', 'நூல் கிடைக்கவில்லையா?'],
    req_p: ['Tell us the title. We message you when we have it.', 'நூலின் பெயரைச் சொல்லுங்கள். கிடைத்ததும் உங்களுக்குத் தெரிவிப்போம்.'],
    req_ph: ['Book title', 'நூலின் பெயர்'], req_phone: ['Your phone number', 'உங்கள் தொலைபேசி இலக்கம்'],
    req_btn: ['Request this book', 'இந்த நூலைக் கோருக'],
    req_ok: ['Thank you. In the real shop we would message you when it arrives.', 'நன்றி. உண்மையான கடையில், நூல் வந்ததும் உங்களுக்குச் செய்தி அனுப்புவோம்.'],

    results_for: ['Results for "{0}"', '"{0}" க்கான முடிவுகள்'], n_items: ['{0} items', '{0} பொருட்கள்'],
    none_h: ['Nothing found for "{0}"', '"{0}" க்கு எதுவும் கிடைக்கவில்லை'], maybe: ['You may mean', 'நீங்கள் தேடுவது இதுவாக இருக்கலாம்'],
    all: ['All', 'அனைத்தும்'], grade: ['Grade {0}', 'தரம் {0}'],
    sort: ['Sort', 'வரிசை'], sort_rel: ['Suggested', 'பரிந்துரை'], sort_low: ['Price: low to high', 'விலை: குறைவிலிருந்து'],
    sort_high: ['Price: high to low', 'விலை: அதிகத்திலிருந்து'],
    addShort: ['Add', 'சேர்'], out: ['Out of stock', 'கையிருப்பில் இல்லை'],
    search_note: ['Search also finds Tamil titles typed in English letters, and forgives spelling mistakes.',
      'தமிழ் நூல் பெயர்களை ஆங்கில எழுத்துகளில் தட்டச்சிட்டாலும், எழுத்துப்பிழை இருந்தாலும் தேடல் கண்டுபிடிக்கும்.'],

    inStock: ['In stock', 'கையிருப்பில் உள்ளது'], lowStock: ['Only {0} left', '{0} மட்டுமே உள்ளது'],
    addCart: ['Add to cart', 'கூடையில் சேர்'], askWa: ['Ask about this on WhatsApp', 'இது பற்றி வாட்ஸ்அப்பில் கேளுங்கள்'],
    notify: ['Tell me when it is back', 'மீண்டும் வந்ததும் தெரிவிக்கவும்'],
    notify_ok: ['In the real shop we would message you when it is back in stock.', 'உண்மையான கடையில், மீண்டும் கையிருப்புக்கு வந்ததும் செய்தி அனுப்புவோம்.'],
    language: ['Language', 'மொழி'], section: ['Section', 'பிரிவு'], code: ['Barcode', 'பார்கோடு'], gradeL: ['Grade', 'தரம்'],
    del_h: ['Delivery', 'விநியோகம்'],
    del_post: ['By post anywhere in Sri Lanka: {0}. Usually 2 to 4 days.', 'இலங்கை முழுவதும் தபால் மூலம்: {0}. வழமையாக 2 முதல் 4 நாட்கள்.'],
    del_pick: ['Collect at the shop in Eravur: free.', 'ஏறாவூர் கடையில் பெற்றுக்கொள்ளல்: இலவசம்.'],
    del_free: ['Free delivery on orders over {0}.', '{0} க்கு மேற்பட்ட ஆர்டர்களுக்கு விநியோகம் இலவசம்.'],
    similar: ['Similar items', 'இதே போன்றவை'], notFound: ['We could not find that book.', 'அந்த நூல் கிடைக்கவில்லை.'],
    backHome: ['Back to the shop', 'கடைக்குத் திரும்ப'],

    cart_h: ['Your cart', 'உங்கள் கூடை'], cart_empty: ['Your cart is empty.', 'உங்கள் கூடை காலியாக உள்ளது.'], browse: ['Browse books', 'நூல்களைப் பார்க்க'],
    subtotal: ['Subtotal', 'உப மொத்தம்'], deliveryL: ['Delivery', 'விநியோகம்'], total: ['Total', 'மொத்தம்'], free: ['Free', 'இலவசம்'],
    toFree: ['Add {0} more for free delivery.', 'இலவச விநியோகத்துக்கு இன்னும் {0} சேருங்கள்.'], gotFree: ['You have free delivery.', 'உங்களுக்கு விநியோகம் இலவசம்.'],
    checkout: ['Checkout', 'ஆர்டர் செய்யத் தொடர்க'], remove: ['Remove', 'நீக்கு'], orderWa: ['Or order on WhatsApp', 'அல்லது வாட்ஸ்அப்பில் ஆர்டர் செய்ய'],
    less: ['One less', 'ஒன்று குறை'], more: ['One more', 'ஒன்று கூட்டு'],

    co_h: ['Checkout', 'ஆர்டர்'], step1: ['Your details', 'உங்கள் விபரங்கள்'], step2: ['Delivery', 'விநியோகம்'], step3: ['Payment', 'கொடுப்பனவு'],
    name: ['Name', 'பெயர்'], phone: ['Phone number', 'தொலைபேசி இலக்கம்'], address: ['Address', 'முகவரி'], town: ['Town', 'நகரம்'],
    phone_note: ['We send order updates to this number on WhatsApp or SMS. No account needed.',
      'ஆர்டர் பற்றிய தகவல்கள் இந்த இலக்கத்துக்கு வாட்ஸ்அப் அல்லது SMS மூலம் அனுப்பப்படும். கணக்கு தேவையில்லை.'],
    fill: ['Fill in sample details', 'மாதிரி விபரங்களை நிரப்பு'], cont: ['Continue', 'தொடர்க'], back: ['Back', 'பின்செல்'],
    err_req: ['Please fill in this field.', 'இதை நிரப்புங்கள்.'],
    err_phone: ['Please enter a phone number with at least 9 digits.', 'குறைந்தது 9 இலக்கங்கள் கொண்ட தொலைபேசி இலக்கத்தை உள்ளிடுங்கள்.'],
    d_post: ['By post', 'தபால் மூலம்'], d_post_s: ['2 to 4 days, anywhere in Sri Lanka', '2 முதல் 4 நாட்கள், இலங்கை முழுவதும்'],
    d_pick: ['Collect at the shop', 'கடையில் பெற்றுக்கொள்ளல்'], d_pick_s: ['Eravur. We message you when it is ready.', 'ஏறாவூர். தயாரானதும் செய்தி அனுப்புவோம்.'],
    p_cod: ['Cash on delivery', 'பொருள் கிடைத்ததும் பணம்'], p_cod_s: ['Pay the postman when the parcel arrives.', 'பொதி வந்ததும் தபால்காரரிடம் பணம் செலுத்துங்கள்.'],
    p_shop: ['Pay at the shop', 'கடையில் பணம் செலுத்தல்'], p_shop_s: ['Pay when you collect.', 'பெற்றுக்கொள்ளும்போது செலுத்துங்கள்.'],
    p_card: ['Card or QR', 'அட்டை அல்லது QR'],
    p_card_s: ['Visa, Mastercard or LankaQR, on PayHere\'s secure page.', 'Visa, Mastercard அல்லது LankaQR; PayHere இன் பாதுகாப்பான பக்கத்தில்.'],
    p_bank: ['Bank transfer', 'வங்கிப் பரிமாற்றம்'],
    p_bank_s: ['Transfer to our account and upload a photo of the slip.', 'எங்கள் கணக்குக்குப் பணம் அனுப்பி, பற்றுச்சீட்டின் படத்தைப் பதிவேற்றுங்கள்.'],
    bank_acct: ['Fathima Books, Sample Bank, account 0000 0000 00', 'Fathima Books, Sample Bank, கணக்கு 0000 0000 00'],
    slip: ['Photo of the slip', 'பற்றுச்சீட்டின் படம்'],
    slip_ok: ['Chosen: {0}. In the preview the file stays on your device.', 'தெரிவு: {0}. முன்னோட்டத்தில் கோப்பு உங்கள் சாதனத்திலேயே இருக்கும்.'],
    adv_tag: ['Team choice', 'குழுவின் தெரிவு'],
    adv: ['Pay the delivery fee ({0}) now by card, and the rest at the door.', 'விநியோகக் கட்டணத்தை ({0}) இப்போது அட்டை மூலம் செலுத்தி, மீதியை வீட்டு வாசலில் செலுத்துங்கள்.'],
    adv_note: ['An option for the team to decide: it cuts fake and refused cash-on-delivery orders.',
      'குழு முடிவுசெய்ய வேண்டிய ஒரு தெரிவு: போலியான, மறுக்கப்படும் COD ஆர்டர்களைக் குறைக்கும்.'],
    card_note: ['In the real shop you now go to PayHere\'s page to pay. The preview skips that step.',
      'உண்மையான கடையில் இப்போது PayHere பக்கத்துக்குச் சென்று பணம் செலுத்துவீர்கள். முன்னோட்டத்தில் அந்தப் படி இல்லை.'],
    place: ['Place order', 'ஆர்டரை உறுதிசெய்'], summary: ['Order summary', 'ஆர்டர் சுருக்கம்'],
    need_slip: ['Please choose a photo of the slip.', 'பற்றுச்சீட்டின் படத்தைத் தெரிவுசெய்யுங்கள்.'],

    pl_h: ['Thank you. Your order is placed.', 'நன்றி. உங்கள் ஆர்டர் பதிவாகியது.'], orderNo: ['Order number', 'ஆர்டர் இலக்கம்'],
    pl_msg: ['We sent this to your phone', 'உங்கள் கைபேசிக்கு இதை அனுப்பினோம்'],
    pl_next_cod: ['Before we pack it, we ask you to confirm the order by a link.', 'பொதி செய்வதற்கு முன், ஒரு இணைப்பு மூலம் ஆர்டரை உறுதிசெய்யக் கேட்போம்.'],
    pl_next_bank: ['We pack your order once we have checked the slip.', 'பற்றுச்சீட்டைச் சரிபார்த்ததும் உங்கள் ஆர்டரைப் பொதி செய்வோம்.'],
    pl_next_card: ['Payment received. We are getting your order ready.', 'கொடுப்பனவு கிடைத்தது. உங்கள் ஆர்டரைத் தயார் செய்கிறோம்.'],
    trackBtn: ['Track this order', 'இந்த ஆர்டரின் நிலையைப் பார்க்க'], keep: ['Keep shopping', 'மேலும் நூல்கள் பார்க்க'],
    pl_none: ['No order has been placed in this preview yet.', 'இந்த முன்னோட்டத்தில் இன்னும் ஆர்டர் எதுவும் செய்யப்படவில்லை.'],
    payL: ['Payment', 'கொடுப்பனவு'],
    pl_install: ['Tip: add Fathima Books to your home screen to reorder in two taps.', 'குறிப்பு: பாத்திமா புக்ஸை முகப்புத் திரையில் சேர்த்தால், இரண்டு தட்டலில் மீண்டும் ஆர்டர் செய்யலாம்.'],

    tr_h: ['Track your order', 'உங்கள் ஆர்டரின் நிலை'],
    tr_p: ['Enter your order number. The real shop also asks for the phone number you ordered with.',
      'ஆர்டர் இலக்கத்தை உள்ளிடுங்கள். உண்மையான கடை, ஆர்டர் செய்த தொலைபேசி இலக்கத்தையும் கேட்கும்.'],
    tr_btn: ['Show status', 'நிலையைக் காட்டு'],
    tr_none: ['We could not find that order. Check the number and try again.', 'அந்த ஆர்டர் கிடைக்கவில்லை. இலக்கத்தைச் சரிபார்த்து மீண்டும் முயலுங்கள்.'],
    tr_try: ['Sample orders to try:', 'முயன்று பார்க்க மாதிரி ஆர்டர்கள்:'],
    trackNo: ['Tracking number', 'கண்காணிப்பு இலக்கம்'], tr_problem: ['Problem with this order?', 'இந்த ஆர்டரில் சிக்கலா?'],
    tr_live: ['This page updates when the shop changes the status.', 'கடை நிலையை மாற்றியதும் இந்தப் பக்கம் புதுப்பிக்கப்படும்.'],
    to: ['Deliver to', 'விநியோக முகவரி'], collectAt: ['Collect at the shop in Eravur', 'ஏறாவூர் கடையில் பெற்றுக்கொள்ளல்'],

    hp_name: ['Book helper', 'நூல் உதவியாளர்'], hp_sub: ['Fathima Books shopping helper', 'பாத்திமா புக்ஸ் உதவியாளர்'],
    hp_new: ['New chat', 'புதிய உரையாடல்'], hp_ph: ['Type your question', 'உங்கள் கேள்வியைத் தட்டச்சிடுங்கள்'], hp_send: ['Send', 'அனுப்பு'],
    hp_close: ['Close', 'மூடு'],
    hp_note: ['I am an AI helper and can make mistakes. Prices and stock come live from our shop.',
      'நான் ஒரு AI உதவியாளர்; தவறுகள் நேரலாம். விலையும் கையிருப்பும் எங்கள் கடையிலிருந்து நேரடியாகப் பெறப்படுகின்றன.'],
    hp_person: ['Talk to a person', 'ஒருவருடன் பேச'],
    hp_hi: ['Hello and welcome to Fathima Books. Tell me what you are looking for: a grade, a subject, a title, or who the book is for.',
      'வணக்கம், பாத்திமா புக்ஸுக்கு வருக. நீங்கள் தேடுவதைச் சொல்லுங்கள்: தரம், பாடம், நூலின் பெயர், அல்லது யாருக்கான நூல் என்று.'],
    hp_q1: ['Grade 8 science books', 'தரம் 8 விஞ்ஞான நூல்கள்'], hp_q2: ['A gift for a ten-year-old', 'பத்து வயதுப் பிள்ளைக்கு ஒரு பரிசு'],
    hp_q3: ['Where is my order?', 'என் ஆர்டர் எங்கே?'], hp_q4: ['How much is delivery?', 'விநியோகக் கட்டணம் எவ்வளவு?'],
    hp_found: ['Here is what we have:', 'எங்களிடம் உள்ளவை:'],
    hp_offer: ['Shall I add {0} to your cart?', '{0} ஐ உங்கள் கூடையில் சேர்க்கட்டுமா?'],
    hp_yes: ['Yes, add it', 'ஆம், சேருங்கள்'], hp_no: ['No, thanks', 'வேண்டாம், நன்றி'],
    hp_added: ['Done. It is in your cart. Anything else?', 'சேர்த்துவிட்டேன். வேறு ஏதாவது வேண்டுமா?'],
    hp_ok: ['No problem. Anything else I can find for you?', 'சரி. வேறு ஏதாவது தேடித் தரட்டுமா?'],
    hp_kids: ['For a child that age, these are popular:', 'அந்த வயதுப் பிள்ளைகளுக்கு இவை பிரபலமானவை:'],
    hp_none: ['I could not find that in our shop. You can request the book and we message you when we have it, or you can talk to a person.',
      'அது எங்கள் கடையில் கிடைக்கவில்லை. நூலைக் கோரலாம்; கிடைத்ததும் செய்தி அனுப்புவோம். அல்லது ஒருவருடன் பேசலாம்.'],
    hp_req: ['Request a book', 'நூலைக் கோருக'],
    hp_del: ['Delivery by post is {0} anywhere in Sri Lanka and usually takes 2 to 4 days. Orders over {1} are delivered free. Collecting at the shop in Eravur is free.',
      'தபால் மூலம் விநியோகம் இலங்கை முழுவதும் {0}; வழமையாக 2 முதல் 4 நாட்கள் எடுக்கும். {1} க்கு மேற்பட்ட ஆர்டர்களுக்கு விநியோகம் இலவசம். ஏறாவூர் கடையில் பெற்றுக்கொள்வது இலவசம்.'],
    hp_pay: ['You can pay cash on delivery, by card or LankaQR, or by bank transfer.',
      'பொருள் கிடைத்ததும் பணம், அட்டை அல்லது LankaQR, அல்லது வங்கிப் பரிமாற்றம் மூலம் செலுத்தலாம்.'],
    hp_order: ['Order {0}: {1}.', 'ஆர்டர் {0}: {1}.'], hp_order_t: [' Tracking number {0}.', ' கண்காணிப்பு இலக்கம் {0}.'],
    hp_order_ask: ['Please give me your order number. It looks like FB-1020.', 'உங்கள் ஆர்டர் இலக்கத்தைத் தாருங்கள். அது FB-1020 போன்று இருக்கும்.'],
    hp_order_no: ['I could not find order {0}. Please check the number.', 'ஆர்டர் {0} கிடைக்கவில்லை. இலக்கத்தைச் சரிபாருங்கள்.'],
    hp_out: ['{0} is out of stock right now.', '{0} தற்போது கையிருப்பில் இல்லை.'],
    hp_open_track: ['Open the track page', 'நிலைப் பக்கத்தைத் திற'], view: ['View', 'பார்க்க']
  });

  /* ---------- search: English, Tamil, Tamil in English letters, small spelling mistakes ---------- */
  const STOP = {};
  ('book books for a an the of do you have i want need any some and in with me show please is are to on ' +
    'நூல் நூல்கள் புத்தகம் புத்தகங்கள் வேண்டும் உள்ளதா').split(' ').forEach(w => { STOP[w] = 1; });
  function norm(s) {
    return String(s || '').toLowerCase().replace(/[^\p{L}\p{M}\p{N}\s/]/gu, ' ').replace(/\s+/g, ' ').trim();
  }
  function hay(b) {
    const sec = D.sections.find(x => x.id === b.sec) || {};
    return norm([b.t, b.tt, b.g, b.a, b.at, b.k, sec.en, sec.ta, b.grade ? 'grade ' + b.grade + ' தரம் ' + b.grade : '', b.lang].join(' '));
  }
  function near(a, b) {
    const max = a.length >= 8 ? 2 : 1;
    if (Math.abs(a.length - b.length) > max) return false;
    let prev = [];
    for (let j = 0; j <= b.length; j++) prev[j] = j;
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      let best = i;
      for (let j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (cur[j] < best) best = cur[j];
      }
      if (best > max) return false;
      prev = cur;
    }
    return prev[b.length] <= max;
  }
  function find(q, mode) {
    const words = norm(q).split(' ').filter(w => w && !STOP[w]);
    if (!words.length) return [];
    const out = [];
    D.books.forEach(b => {
      const text = hay(b), tokens = text.split(' ');
      let hit = 0, score = 0;
      words.forEach(w => {
        if (/^\d+$/.test(w)) { if (tokens.indexOf(w) >= 0) { hit++; score += 2; } return; }
        if (text.indexOf(w) >= 0) { hit++; score += 2; return; }
        if (w.length >= 4 && tokens.some(tk => tk.length >= 4 && near(w, tk))) { hit++; score += 1; }
      });
      if (mode === 'all' ? hit === words.length : hit > 0) out.push({ b: b, hit: hit, score: score });
    });
    out.sort((x, y) => y.hit - x.hit || y.score - x.score);
    return out.map(x => x.b);
  }

  /* ---------- pieces used on several screens ---------- */
  function stockLine(b) {
    const n = FB.stockOf(b);
    if (n <= 0) return `<span class="pill out">${t('out')}</span>`;
    if (n <= 3) return `<span class="pill low">${t('lowStock', n)}</span>`;
    return `<span class="pill ok">${t('inStock')}</span>`;
  }
  function card(b) {
    const n = FB.stockOf(b);
    return `<article class="card"><a class="card-a" href="${link('store/book.html?id=' + b.id)}">${FB.cover(b)}
      <h3 class="card-t">${h(title(b))}</h3><p class="card-m">${h(author(b))}</p></a>
      <div class="card-f"><span class="price">${fmt(b.price)}</span>${n > 0
        ? `<button type="button" class="btn sm" data-act="add" data-id="${b.id}">${t('addShort')}</button>`
        : `<span class="pill out">${t('out')}</span>`}</div></article>`;
  }
  function grid(list, cls) { return `<div class="grid${cls ? ' ' + cls : ''}">${list.map(card).join('')}</div>`; }
  function requestBox(prefill) {
    return `<section class="panel req"><h2>${t('req_h')}</h2><p>${t('req_p')}</p>
      <form class="rowform" data-submit="request"><input type="text" required placeholder="${h(t('req_ph'))}" aria-label="${h(t('req_ph'))}" value="${h(prefill || '')}">
      <input type="tel" required placeholder="${h(t('req_phone'))}" aria-label="${h(t('req_phone'))}">
      <button class="btn" type="submit">${t('req_btn')}</button></form></section>`;
  }
  FB.on('request', form => { form.reset(); FB.toast(t('req_ok')); });
  FB.on('wa', () => FB.toast(t('waMock')));

  /* ---------- home ---------- */
  FB.pages.home = function () {
    const fresh = D.books.filter(b => b.isNew).slice(0, 6);
    const best = D.books.filter(b => b.best).slice(0, 6);
    const tiles = D.sections.map(s => {
      const n = D.books.filter(b => b.sec === s.id).length;
      return `<a class="tile" href="${link('store/list.html?section=' + s.id)}"><strong>${h(FB.secName(s.id))}</strong><span>${t('n_items', n)}</span></a>`;
    }).join('');
    FB.mount(FB.storeChrome(`
      <section class="hero"><h1>${t('hero_t')}</h1><p>${t('hero_s')}</p>
        <div class="hero-a"><a class="btn primary" href="${link('store/list.html?section=school')}">${h(FB.secName('school'))}</a>
        <a class="btn ghost" href="#" data-act="wa">${t('f_wa')}</a></div></section>
      <section><h2 class="h2">${t('sections_h')}</h2><div class="tiles">${tiles}</div></section>
      <section><div class="h2row"><h2 class="h2">${t('new_h')}</h2><a href="${link('store/list.html?show=new')}">${t('seeAll')}</a></div>${grid(fresh, 'row6')}</section>
      <section class="panel band"><div><h2>${t('list_h')}</h2><p>${t('list_p')}</p></div>
        <div class="band-a"><button type="button" class="btn primary" data-act="addList">${t('list_btn')}</button>
        <button type="button" class="btn ghost" data-act="mock">${icon('cam')} ${t('list_photo')}</button></div></section>
      <section><div class="h2row"><h2 class="h2">${t('best_h')}</h2><a href="${link('store/list.html?show=best')}">${t('seeAll')}</a></div>${grid(best, 'row6')}</section>
      ${requestBox()}`));
  };
  FB.on('addList', () => {
    let any = false;
    D.books.filter(b => b.sec === 'school' && b.grade === '8' && FB.stockOf(b) > 0)
      .forEach(b => { if (FB.addToCart(b.id, 1, true)) any = true; });
    if (any) FB.toast(t('listAdded'));
  });

  /* ---------- section and search results ---------- */
  FB.pages.list = function () {
    const q = (FB.qs('q') || '').trim(), sec = FB.qs('section') || '', grade = FB.qs('grade') || '';
    const sort = FB.qs('sort') || '', show = FB.qs('show') || '';
    function url(over) {
      const p = { q: q, section: sec, grade: grade, sort: sort, show: show };
      Object.keys(over).forEach(k => { p[k] = over[k]; });
      const parts = Object.keys(p).filter(k => p[k]).map(k => k + '=' + encodeURIComponent(p[k]));
      return link('store/list.html' + (parts.length ? '?' + parts.join('&') : ''));
    }
    let list, heading;
    if (q) { list = find(q, 'all'); heading = t('results_for', h(q)); }
    else if (show === 'new') { list = D.books.filter(b => b.isNew); heading = t('new_h'); }
    else if (show === 'best') { list = D.books.filter(b => b.best); heading = t('best_h'); }
    else if (sec) { list = D.books.filter(b => b.sec === sec); heading = h(FB.secName(sec)); }
    else { list = D.books.slice(); heading = t('all'); }

    let chips = '';
    if (sec === 'school' && !q) {
      const grades = [];
      D.books.forEach(b => { if (b.sec === 'school' && b.grade && grades.indexOf(b.grade) < 0) grades.push(b.grade); });
      chips = `<div class="chips"><a class="chip ${grade ? '' : 'on'}" href="${url({ grade: '' })}">${t('all')}</a>` +
        grades.map(g => `<a class="chip ${grade === g ? 'on' : ''}" href="${url({ grade: g })}">${/^\d+$/.test(g) ? t('grade', g) : h(g)}</a>`).join('') + '</div>';
      if (grade) list = list.filter(b => b.grade === grade);
    }
    if (sort === 'low') list.sort((a, b) => a.price - b.price);
    if (sort === 'high') list.sort((a, b) => b.price - a.price);

    let bodyHtml;
    if (list.length) {
      bodyHtml = grid(list);
    } else {
      const maybe = q ? find(q, 'any').slice(0, 4) : [];
      bodyHtml = `<div class="panel empty"><h2>${t('none_h', h(q))}</h2></div>` +
        (maybe.length ? `<h2 class="h2">${t('maybe')}</h2>${grid(maybe)}` : '') + requestBox(q);
    }
    const sortSel = `<label class="sortsel">${t('sort')} <select id="sortSel">
      <option value="">${t('sort_rel')}</option><option value="low" ${sort === 'low' ? 'selected' : ''}>${t('sort_low')}</option>
      <option value="high" ${sort === 'high' ? 'selected' : ''}>${t('sort_high')}</option></select></label>`;
    FB.mount(FB.storeChrome(`
      <div class="h2row"><div><h1 class="h1">${heading}</h1><p class="muted">${t('n_items', list.length)}</p></div>${list.length ? sortSel : ''}</div>
      ${chips}${bodyHtml}
      ${q ? `<p class="hint">${t('search_note')}</p>` : ''}`, { sec: sec, q: q }));
    const sel = document.getElementById('sortSel');
    if (sel) sel.addEventListener('change', () => { window.location.href = url({ sort: sel.value }); });
  };

  /* ---------- book page ---------- */
  FB.pages.book = function () {
    const b = FB.book(FB.qs('id') || 's3');
    if (!b) {
      FB.mount(FB.storeChrome(`<div class="panel empty"><h1 class="h1">${t('notFound')}</h1><a class="btn" href="${link('store/home.html')}">${t('backHome')}</a></div>`));
      return;
    }
    const n = FB.stockOf(b);
    const facts = [[t('section'), h(FB.secName(b.sec))]];
    if (b.grade) facts.push([t('gradeL'), h(b.grade)]);
    if (b.lang) facts.push([t('language'), h(b.lang)]);
    facts.push([t('code'), h(b.code)]);
    const similar = D.books.filter(x => x.sec === b.sec && x.id !== b.id)
      .sort((x, y) => (y.grade === b.grade ? 1 : 0) - (x.grade === b.grade ? 1 : 0)).slice(0, 4);
    FB.mount(FB.storeChrome(`
      <nav class="crumbs"><a href="${link('store/home.html')}">Fathima Books</a> / <a href="${link('store/list.html?section=' + b.sec)}">${h(FB.secName(b.sec))}</a></nav>
      <article class="bookpage">
        <div class="bookpage-c">${FB.cover(b, 'lg')}</div>
        <div class="bookpage-b">
          <h1 class="h1">${h(title(b))}</h1>
          ${b.g && FB.lang() === 'en' ? `<p class="gloss">${h(b.g)}</p>` : ''}
          <p class="muted">${h(author(b))}</p>
          <p class="bigprice">${fmt(b.price)} ${stockLine(b)}</p>
          <div class="actions">${n > 0
            ? `<button type="button" class="btn primary lg" data-act="add" data-id="${b.id}">${icon('cart')} ${t('addCart')}</button>`
            : `<button type="button" class="btn primary lg" data-act="mock" data-msg="${h(t('notify_ok'))}">${t('notify')}</button>`}
            <button type="button" class="btn ghost lg" data-act="wa">${icon('chat')} ${t('askWa')}</button></div>
          <p class="desc">${h(FB.lang() === 'ta' ? (b.dt || b.d) : b.d)}</p>
          <dl class="facts">${facts.map(f => `<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join('')}</dl>
          <div class="panel delivery"><h2>${icon('truck')} ${t('del_h')}</h2>
            <ul><li>${t('del_post', fmt(D.shop.delivery))}</li><li>${t('del_pick')}</li><li>${t('del_free', fmt(D.shop.freeOver))}</li></ul></div>
        </div>
      </article>
      ${similar.length ? `<section><h2 class="h2">${t('similar')}</h2>${grid(similar)}</section>` : ''}`, { sec: b.sec }));
  };

  /* ---------- cart ---------- */
  function feeFor(sub, delivery) {
    if (delivery === 'pickup') return 0;
    return sub >= D.shop.freeOver ? 0 : D.shop.delivery;
  }
  FB.pages.cart = function () {
    FB.mount(FB.storeChrome(`<h1 class="h1">${t('cart_h')}</h1><div id="cartBox"></div>`));
    drawCart();
  };
  function drawCart() {
    const box = document.getElementById('cartBox');
    if (!box) return;
    const lines = FB.cartLines();
    if (!lines.length) {
      box.innerHTML = `<div class="panel empty"><p>${t('cart_empty')}</p><a class="btn primary" href="${link('store/home.html')}">${t('browse')}</a></div>`;
      return;
    }
    const sub = FB.cartTotal(), fee = feeFor(sub, 'post');
    box.innerHTML = `<div class="split"><div class="lines">${lines.map(l => `
        <div class="line"><a href="${link('store/book.html?id=' + l.b.id)}">${FB.cover(l.b, 'xs')}</a>
          <div class="line-b"><a href="${link('store/book.html?id=' + l.b.id)}"><strong>${h(title(l.b))}</strong></a><span class="muted">${fmt(l.b.price)}</span>
            <div class="stepper" role="group" aria-label="${h(t('qty'))}">
              <button type="button" data-act="qty" data-id="${l.b.id}" data-d="-1" aria-label="${h(t('less'))}">&minus;</button>
              <span>${l.q}</span>
              <button type="button" data-act="qty" data-id="${l.b.id}" data-d="1" aria-label="${h(t('more'))}">+</button>
              <button type="button" class="linkbtn" data-act="qty" data-id="${l.b.id}" data-d="0">${t('remove')}</button></div></div>
          <strong class="line-t">${fmt(l.b.price * l.q)}</strong></div>`).join('')}</div>
      <aside class="panel sum"><dl class="totals"><div><dt>${t('subtotal')}</dt><dd>${fmt(sub)}</dd></div>
        <div><dt>${t('deliveryL')}</dt><dd>${fee ? fmt(fee) : t('free')}</dd></div>
        <div class="grand"><dt>${t('total')}</dt><dd>${fmt(sub + fee)}</dd></div></dl>
        <p class="hint">${fee ? t('toFree', fmt(D.shop.freeOver - sub)) : t('gotFree')}</p>
        <a class="btn primary lg block" href="${link('store/checkout.html')}">${t('checkout')}</a>
        <button type="button" class="btn ghost block" data-act="wa">${t('orderWa')}</button></aside></div>`;
  }
  FB.on('qty', el => {
    const id = el.getAttribute('data-id'), d = Number(el.getAttribute('data-d'));
    const b = FB.book(id), cur = S.cart[id] || 0;
    if (d === 0 || cur + d <= 0) delete S.cart[id];
    else if (cur + d > FB.stockOf(b)) { FB.toast(t('noMore', FB.stockOf(b))); return; }
    else S.cart[id] = cur + d;
    FB.save(); FB.updateBadge(); drawCart();
  });

  /* ---------- checkout ---------- */
  FB.pages.checkout = function () {
    const F = { step: 1, name: '', phone: '', address: '', town: '', delivery: 'post', pay: 'cod', adv: false, slip: '', err: {} };
    FB.mount(FB.storeChrome(`<h1 class="h1">${t('co_h')}</h1><div id="co"></div>`, { noHelper: true }));
    const box = document.getElementById('co');

    function field(k, label, type, note) {
      return `<label class="field ${F.err[k] ? 'bad' : ''}"><span>${label}</span>
        <input type="${type || 'text'}" data-k="${k}" value="${h(F[k])}" autocomplete="off">
        ${F.err[k] ? `<em>${F.err[k]}</em>` : ''}${note ? `<small>${note}</small>` : ''}</label>`;
    }
    function choice(k, v, label, sub, extra) {
      return `<button type="button" class="choice ${F[k] === v ? 'on' : ''}" data-act="pick" data-k="${k}" data-v="${v}" aria-pressed="${F[k] === v}">
        <span class="dot"></span><span><strong>${label}</strong><small>${sub}</small></span>${extra || ''}</button>`;
    }
    function draw() {
      const lines = FB.cartLines();
      if (!lines.length) {
        box.innerHTML = `<div class="panel empty"><p>${t('cart_empty')}</p><a class="btn primary" href="${link('store/home.html')}">${t('browse')}</a></div>`;
        return;
      }
      const sub = FB.cartTotal(), fee = feeFor(sub, F.delivery);
      const steps = [t('step1'), t('step2'), t('step3')].map((s, i) =>
        `<li class="${F.step === i + 1 ? 'on' : ''} ${F.step > i + 1 ? 'done' : ''}"><span>${i + 1}</span>${s}</li>`).join('');
      let main;
      if (F.step === 1) {
        main = `<h2>${t('step1')}</h2>${field('name', t('name'))}${field('phone', t('phone'), 'tel', t('phone_note'))}
          ${field('address', t('address'))}${field('town', t('town'))}
          <div class="btnrow"><button type="button" class="btn ghost" data-act="fill">${t('fill')}</button>
          <button type="button" class="btn primary lg" data-act="next">${t('cont')}</button></div>`;
      } else if (F.step === 2) {
        main = `<h2>${t('step2')}</h2>
          ${choice('delivery', 'post', t('d_post'), t('d_post_s'), `<b>${feeFor(sub, 'post') ? fmt(feeFor(sub, 'post')) : t('free')}</b>`)}
          ${choice('delivery', 'pickup', t('d_pick'), t('d_pick_s'), `<b>${t('free')}</b>`)}
          <div class="btnrow"><button type="button" class="btn ghost" data-act="prev">${t('back')}</button>
          <button type="button" class="btn primary lg" data-act="next">${t('cont')}</button></div>`;
      } else {
        const pick = F.delivery === 'pickup';
        main = `<h2>${t('step3')}</h2>
          ${choice('pay', 'cod', pick ? t('p_shop') : t('p_cod'), pick ? t('p_shop_s') : t('p_cod_s'))}
          ${F.pay === 'cod' && !pick && fee ? `<div class="sub teamopt"><span class="tag">${t('adv_tag')}</span>
            <label class="check"><input type="checkbox" data-k="adv" ${F.adv ? 'checked' : ''}> <span>${t('adv', fmt(fee))}</span></label>
            <small>${t('adv_note')}</small></div>` : ''}
          ${choice('pay', 'card', t('p_card'), t('p_card_s'))}
          ${F.pay === 'card' ? `<p class="sub hint">${t('card_note')}</p>` : ''}
          ${choice('pay', 'bank', t('p_bank'), t('p_bank_s'))}
          ${F.pay === 'bank' ? `<div class="sub"><p><strong>${t('bank_acct')}</strong></p>
            <label class="field ${F.err.slip ? 'bad' : ''}"><span>${t('slip')}</span><input type="file" accept="image/*" data-k="slip">
            ${F.err.slip ? `<em>${F.err.slip}</em>` : ''}${F.slip ? `<small>${t('slip_ok', h(F.slip))}</small>` : ''}</label></div>` : ''}
          <div class="btnrow"><button type="button" class="btn ghost" data-act="prev">${t('back')}</button>
          <button type="button" class="btn primary lg" data-act="place">${t('place')}</button></div>`;
      }
      box.innerHTML = `<ol class="steps">${steps}</ol><div class="split"><section class="panel">${main}</section>
        <aside class="panel sum"><h2>${t('summary')}</h2>
          <ul class="mini">${lines.map(l => `<li><span>${l.q} &times; ${h(title(l.b))}</span><span>${fmt(l.b.price * l.q)}</span></li>`).join('')}</ul>
          <dl class="totals"><div><dt>${t('subtotal')}</dt><dd>${fmt(sub)}</dd></div>
          <div><dt>${t('deliveryL')}</dt><dd>${fee ? fmt(fee) : t('free')}</dd></div>
          <div class="grand"><dt>${t('total')}</dt><dd>${fmt(sub + fee)}</dd></div></dl></aside></div>`;
    }
    box.addEventListener('input', e => {
      const k = e.target.getAttribute('data-k');
      if (!k) return;
      if (e.target.type === 'checkbox') F[k] = e.target.checked;
      else if (e.target.type === 'file') { F.slip = e.target.files && e.target.files[0] ? e.target.files[0].name : ''; F.err = {}; draw(); }
      else F[k] = e.target.value;
    });
    FB.on('fill', () => { F.name = 'A. Customer'; F.phone = '077 000 0000'; F.address = '12 Sample Road'; F.town = 'Eravur'; F.err = {}; draw(); });
    FB.on('pick', el => { F[el.getAttribute('data-k')] = el.getAttribute('data-v'); F.err = {}; draw(); });
    FB.on('prev', () => { F.step = Math.max(1, F.step - 1); F.err = {}; draw(); });
    FB.on('next', () => {
      F.err = {};
      if (F.step === 1) {
        ['name', 'address', 'town'].forEach(k => { if (!F[k].trim()) F.err[k] = t('err_req'); });
        if (F.phone.replace(/\D/g, '').length < 9) F.err.phone = t('err_phone');
        if (Object.keys(F.err).length) { draw(); return; }
      }
      F.step += 1; draw(); window.scrollTo(0, 0);
    });
    FB.on('place', () => {
      if (F.pay === 'bank' && !F.slip) { F.err = { slip: t('need_slip') }; draw(); return; }
      const lines = FB.cartLines(), sub = FB.cartTotal(), fee = feeFor(sub, F.delivery);
      const id = 'FB-' + S.seq;
      S.seq += 1;
      S.orders.unshift({ id: id, name: F.name.trim(), phone: F.phone.trim(), address: F.address.trim(), town: F.town.trim(), lang: FB.lang(),
        items: lines.map(l => ({ id: l.b.id, q: l.q, price: l.b.price })), delivery: F.delivery, fee: fee, pay: F.pay,
        paid: F.pay === 'card', slip: F.pay === 'bank', adv: F.pay === 'cod' && F.adv, codOk: false,
        status: 'new', log: { new: Date.now() }, track: '' });
      lines.forEach(l => FB.setStock(l.b, FB.stockOf(l.b) - l.q));
      S.cart = {}; S.last = id; FB.save();
      window.location.href = link('store/placed.html?id=' + id);
    });
    draw();
  };

  /* ---------- order placed ---------- */
  function payName(o) {
    if (o.pay === 'card') return t('p_card');
    if (o.pay === 'bank') return t('p_bank');
    return o.delivery === 'pickup' ? t('p_shop') : t('p_cod');
  }
  function orderLines(o) {
    return `<ul class="mini">${o.items.map(i => {
      const b = FB.book(i.id);
      return `<li><span>${i.q} &times; ${h(b ? title(b) : i.id)}</span><span>${fmt(i.price * i.q)}</span></li>`;
    }).join('')}</ul>
    <dl class="totals"><div><dt>${t('deliveryL')}</dt><dd>${o.fee ? fmt(o.fee) : t('free')}</dd></div>
    <div class="grand"><dt>${t('total')}</dt><dd>${fmt(FB.orderTotal(o))}</dd></div></dl>`;
  }
  FB.pages.placed = function () {
    const o = FB.order(FB.qs('id') || S.last);
    if (!o) {
      FB.mount(FB.storeChrome(`<div class="panel empty"><h1 class="h1">${t('pl_none')}</h1><a class="btn primary" href="${link('store/home.html')}">${t('backHome')}</a></div>`));
      return;
    }
    const next = o.pay === 'card' ? t('pl_next_card') : o.pay === 'bank' ? t('pl_next_bank') : t('pl_next_cod');
    FB.mount(FB.storeChrome(`
      <section class="placed"><div class="tick">${icon('check')}</div><h1 class="h1">${t('pl_h')}</h1>
        <p class="orderno">${t('orderNo')} <strong>${h(o.id)}</strong></p><p>${next}</p></section>
      <div class="split"><section class="panel"><h2>${t('pl_msg')}</h2>${FB.waBubble(FB.waText(o, 'new'))}
          <div class="btnrow"><a class="btn primary" href="${link('store/track.html?id=' + o.id)}">${t('trackBtn')}</a>
          <a class="btn ghost" href="${link('store/home.html')}">${t('keep')}</a></div>
          <p class="hint">${icon('phone')} ${t('pl_install')}</p></section>
        <aside class="panel sum"><h2>${t('summary')}</h2>${orderLines(o)}
          <p class="muted">${t('payL')}: ${payName(o)}</p></aside></div>`));
  };

  /* ---------- track order ---------- */
  FB.pages.track = function () {
    const id = (FB.qs('id') || S.last || '').trim();
    FB.mount(FB.storeChrome(`<h1 class="h1">${t('tr_h')}</h1><p class="muted">${t('tr_p')}</p>
      <form class="rowform" method="get" action="${link('store/track.html')}">
        <input name="id" type="text" required placeholder="FB-1020" aria-label="${h(t('orderNo'))}" value="${h(id)}">
        <input name="phone" type="tel" placeholder="${h(t('phone'))}" aria-label="${h(t('phone'))}">
        <button class="btn primary" type="submit">${t('tr_btn')}</button></form>
      <div id="trackBox"></div>
      <p class="hint">${t('tr_try')} ${S.orders.slice(0, 5).map(o => `<a href="${link('store/track.html?id=' + o.id)}">${o.id}</a>`).join(' · ')}</p>`));
    function draw() {
      const box = document.getElementById('trackBox');
      if (!box) return;
      if (!id) { box.innerHTML = ''; return; }
      const o = FB.order(id);
      if (!o) { box.innerHTML = `<div class="panel empty"><p>${t('tr_none')}</p></div>`; return; }
      const f = FB.flow(o), cur = f.indexOf(o.status);
      box.innerHTML = `<div class="split"><section class="panel"><h2>${h(o.id)} <span class="pill ok">${FB.stLabel(o, o.status)}</span></h2>
          <ol class="timeline">${f.map((st, i) => `<li class="${i < cur ? 'done' : ''} ${i === cur ? 'now' : ''}">
            <span class="dot">${i <= cur ? icon('check') : ''}</span><div><strong>${FB.stLabel(o, st)}</strong>
            ${i <= cur ? `<small>${FB.when(FB.stamp(o, st))}</small>` : ''}
            ${st === 'posted' && o.track && i <= cur ? `<small>${t('trackNo')}: <b>${h(o.track)}</b></small>` : ''}</div></li>`).join('')}</ol>
          <p class="hint">${t('tr_live')}</p>
          <button type="button" class="btn ghost" data-act="wa">${icon('chat')} ${t('tr_problem')}</button></section>
        <aside class="panel sum"><h2>${t('summary')}</h2>${orderLines(o)}
          <p class="muted">${o.delivery === 'pickup' ? t('collectAt') : t('to') + ': ' + h(o.town)}</p></aside></div>`;
    }
    FB.onSync = draw;
    draw();
  };

  /* ---------- book helper (scripted in the preview; Claude in the real shop) ---------- */
  let typing = false;
  function say(msg) { S.chat.push(msg); if (S.chat.length > 40) S.chat.splice(0, S.chat.length - 40); FB.save(); }
  function hello() {
    return { who: 'bot', text: t('hp_hi'), quick: [t('hp_q1'), t('hp_q2'), t('hp_q3'), t('hp_q4')] };
  }
  function orderAnswer(id) {
    const o = FB.order(id);
    if (!o) return { who: 'bot', text: t('hp_order_no', id) };
    return { who: 'bot', text: t('hp_order', o.id, FB.stLabel(o, o.status)) + (o.track ? t('hp_order_t', o.track) : ''),
      go: ['store/track.html?id=' + o.id, t('hp_open_track')] };
  }
  function offer(list, lead) {
    const inStock = list.filter(b => FB.stockOf(b) > 0).slice(0, 2);
    const out = [];
    if (!inStock.length) {
      out.push({ who: 'bot', text: t('hp_out', title(list[0])) + ' ' + t('hp_none'), go: ['store/list.html?q=' + encodeURIComponent(title(list[0])), t('hp_req')] });
      return out;
    }
    out.push({ who: 'bot', text: lead, cards: inStock.map(b => b.id) });
    S.offer = inStock[0].id;
    out.push({ who: 'bot', text: t('hp_offer', title(inStock[0])), quick: [t('hp_yes'), t('hp_no')] });
    return out;
  }
  function answer(text) {
    const s = text.toLowerCase().trim();
    const m = s.match(/fb[-\s]?(\d{4})/);
    const had = S.offer;
    S.offer = null;
    if (m) return [orderAnswer('FB-' + m[1])];
    if (had && (text === t('hp_yes') || /^(yes|yeah|ok|okay|sure|add|ஆம்|சரி)/.test(s))) {
      FB.addToCart(had, 1, true);
      return [{ who: 'bot', text: t('hp_added') }];
    }
    if (had && (text === t('hp_no') || /^(no|nope|வேண்டாம்|இல்லை)/.test(s))) return [{ who: 'bot', text: t('hp_ok') }];
    if (/(my order|where.*order|track|parcel|ஆர்டர்|பொதி)/.test(s)) {
      return [S.last ? orderAnswer(S.last) : { who: 'bot', text: t('hp_order_ask') }];
    }
    if (/(deliver|shipping|courier|postage|விநியோக|தபால்)/.test(s)) return [{ who: 'bot', text: t('hp_del', fmt(D.shop.delivery), fmt(D.shop.freeOver)) }];
    if (/(pay|cash|cod|card|bank|கொடுப்பனவு|பணம்|அட்டை|வங்கி)/.test(s)) return [{ who: 'bot', text: t('hp_pay') }];
    if (/(gift|present|year[- ]old|years old|child|kid|பரிசு|வயது|பிள்ளை|சிறுவர்|குழந்தை)/.test(s)) {
      const ids = FB.lang() === 'ta' ? ['t4', 'i4', 'e2', 'e1'] : ['e2', 't4', 'e1', 'i4'];
      return offer(ids.map(FB.book).filter(Boolean), t('hp_kids'));
    }
    if (/^(hi|hello|hey|salam|assalam|வணக்கம்|ஹலோ)/.test(s)) return [hello()];
    const list = find(text, 'any');
    if (!list.length) return [{ who: 'bot', text: t('hp_none'), go: ['store/list.html?q=' + encodeURIComponent(text), t('hp_req')] }];
    return offer(list, t('hp_found'));
  }
  function msgHtml(m) {
    let out = `<div class="msg ${m.who}"><p>${h(m.text)}</p>${m.go ? `<a class="btn sm ghost" href="${link(m.go[0])}">${h(m.go[1])}</a>` : ''}</div>`;
    (m.cards || []).forEach(id => {
      const b = FB.book(id);
      if (!b) return;
      const n = FB.stockOf(b);
      out += `<div class="pcard">${FB.cover(b, 'xs')}<div class="pcard-b"><strong>${h(title(b))}</strong>
        <span><b>${fmt(b.price)}</b> ${n <= 0 ? t('out') : n <= 3 ? t('lowStock', n) : t('inStock')}</span></div>
        <div class="pcard-a"><a class="btn sm ghost" href="${link('store/book.html?id=' + b.id)}">${t('view')}</a>
        ${n > 0 ? `<button type="button" class="btn sm" data-act="add" data-id="${b.id}">${t('addShort')}</button>` : ''}</div></div>`;
    });
    return out;
  }
  function drawChat() {
    const log = document.getElementById('chatLog');
    if (!log) return;
    if (!S.chat.length) say(hello());
    log.innerHTML = S.chat.map(msgHtml).join('') + (typing ? '<div class="msg bot typing"><p><i></i><i></i><i></i></p></div>' : '');
    const last = S.chat[S.chat.length - 1];
    document.getElementById('chatQuick').innerHTML = (!typing && last && last.quick ? last.quick : [])
      .map(q => `<button type="button" class="chip" data-act="helperQuick" data-q="${h(q)}">${h(q)}</button>`).join('');
    log.scrollTop = log.scrollHeight;
  }
  function chatHtml(inSheet) {
    return `<div class="chat ${inSheet ? '' : 'full'}">
      <header class="chat-h"><span class="avatar">${icon('book')}</span>
        <div class="chat-who"><strong>${t('hp_name')} <span class="ai">AI</span></strong><small>${t('hp_sub')}</small></div>
        <button type="button" class="linkbtn" data-act="helperNew">${t('hp_new')}</button>
        ${inSheet ? `<button type="button" class="iconbtn" data-act="sheetClose" aria-label="${h(t('hp_close'))}">${icon('x')}</button>` : ''}</header>
      <div class="chat-log" id="chatLog" aria-live="polite"></div>
      <div class="chat-quick" id="chatQuick"></div>
      <form class="chat-f" data-submit="helperSend"><input id="chatIn" type="text" autocomplete="off" placeholder="${h(t('hp_ph'))}" aria-label="${h(t('hp_ph'))}">
        <button class="btn primary" type="submit">${icon('send')}<span>${t('hp_send')}</span></button></form>
      <p class="chat-note">${t('hp_note')} <a href="#" data-act="wa">${t('hp_person')}</a></p></div>`;
  }
  function ask(text) {
    text = String(text || '').trim();
    if (!text || typing) return;
    say({ who: 'me', text: text });
    typing = true;
    drawChat();
    window.setTimeout(() => {
      typing = false;
      answer(text).forEach(say);
      FB.save();
      drawChat();
    }, 650);
  }
  FB.on('helperOpen', () => { FB.sheet(chatHtml(true), 'chat-sheet'); drawChat(); });
  FB.on('helperNew', () => { S.chat = []; S.offer = null; FB.save(); drawChat(); });
  FB.on('helperQuick', el => ask(el.getAttribute('data-q')));
  FB.on('helperSend', form => { const inp = form.querySelector('input'); ask(inp.value); inp.value = ''; });
  FB.pages.helper = function () {
    FB.mount(FB.storeChrome(chatHtml(false), { noHelper: true }));
    drawChat();
  };
})();
