/* NEXT PHASE — app.js (v4)
   كل البيانات اللي محتاجة عادل في config.js. الملف ده مش محتاج تعديل. */
(function () {
  'use strict';

  var CFG = window.NF || {};
  var doc = document.documentElement;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var lang = 'ar';

  /* ---------------- analytics (loads only what has an ID in config.js) ---------------- */
  var AN = CFG.analytics || {};
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  var META_MAP = { consult_open: 'ViewContent', consult_submit: 'Lead', form_submit: 'Lead', payment_method_click: 'InitiateCheckout', whatsapp_click: 'Contact' };
  var TT_MAP = { consult_open: 'ViewContent', consult_submit: 'SubmitForm', form_submit: 'SubmitForm', payment_method_click: 'InitiateCheckout', whatsapp_click: 'Contact' };
  function track(name, params) {
    params = params || {};
    try { if (AN.ga) gtag('event', name, params); } catch (e) {}
    try { if (AN.metaPixel && window.fbq && META_MAP[name]) window.fbq('track', META_MAP[name], params); } catch (e) {}
    try { if (AN.tiktokPixel && window.ttq && TT_MAP[name]) window.ttq.track(TT_MAP[name], params); } catch (e) {}
  }
  function loadScript(src) { var s = document.createElement('script'); s.async = true; s.src = src; document.head.appendChild(s); }
  function initAnalytics() {
    if (AN.ga) {
      gtag('js', new Date());
      gtag('config', AN.ga);
      loadScript('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(AN.ga));
    }
    if (AN.clarity) {
      (function (c, l, a, r, i, t, y) {
        c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
        t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
        y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
      })(window, document, 'clarity', 'script', AN.clarity);
    }
    if (AN.metaPixel) {
      !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
      window.fbq('init', AN.metaPixel); window.fbq('track', 'PageView');
    }
    if (AN.tiktokPixel) {
      !function (w, d, t) { w.TiktokAnalyticsObject = t; var ttq = w[t] = w[t] || []; ttq.methods = ['page', 'track', 'identify', 'instances', 'debug', 'on', 'off', 'once', 'ready', 'alias', 'group', 'enableCookie', 'disableCookie']; ttq.setAndDefer = function (t, e) { t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))); }; }; for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]); ttq.load = function (e) { var n = 'https://analytics.tiktok.com/i18n/pixel/events.js'; ttq._i = ttq._i || {}; ttq._i[e] = []; ttq._i[e]._u = n; var o = d.createElement('script'); o.type = 'text/javascript'; o.async = !0; o.src = n + '?sdkid=' + e + '&lib=' + t; var a = d.getElementsByTagName('script')[0]; a.parentNode.insertBefore(o, a); }; ttq.load(AN.tiktokPixel); ttq.page(); }(window, document, 'ttq');
    }
    // every WhatsApp link click
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href*="wa.me"],a[href*="api.whatsapp.com"]');
      if (a) track('whatsapp_click', { link_location: (a.id || (a.closest('section') || {}).id || 'page') });
    }, true);
  }
  function startAnalytics() {
    if (!(AN.ga || AN.clarity || AN.metaPixel || AN.tiktokPixel)) return;
    var go = function () { try { initAnalytics(); } catch (e) {} };
    var later = function () { setTimeout(go, 300); };
    if (document.readyState === 'complete') later();
    else window.addEventListener('load', later);
  }

  /* ---------------- language ---------------- */
  function applyLang() {
    doc.lang = lang;
    doc.dir = lang === 'ar' ? 'rtl' : 'ltr';
    $$('[data-en]').forEach(function (el) {
      if (!el.dataset.ar) el.dataset.ar = el.textContent;
      el.textContent = lang === 'en' ? el.dataset.en : el.dataset.ar;
    });
    $$('[data-ph-en]').forEach(function (el) {
      el.placeholder = lang === 'en' ? (el.dataset.phEn || '') : (el.dataset.phAr || '');
    });
    var b = $('#lang');
    if (b) b.textContent = lang === 'ar' ? 'EN' : 'عربي';
    document.title = lang === 'en'
      ? 'Next Phase — Online training with Coach Abdalla'
      : 'نيكست فيز | Next Phase — تدريب أونلاين مع كوتش عبدالله';
    applyWa();
  }

  /* ---------------- whatsapp links ---------------- */
  function waHref(msg) {
    var n = (CFG.whatsapp || '').replace(/[^\d]/g, '');
    if (!n) return '#apply';
    return 'https://wa.me/' + n + (msg ? '?text=' + encodeURIComponent(msg) : '');
  }
  function applyWa() {
    $$('[data-wa]').forEach(function (a) {
      var msg = a.dataset.wa;
      if (lang === 'en') msg = a.dataset.waEn || msg;
      a.setAttribute('href', waHref(msg));
      if (CFG.whatsapp) { a.setAttribute('target', '_blank'); a.setAttribute('rel', 'noopener'); }
      else { a.removeAttribute('target'); }
    });
  }

  /* ---------------- config → page ---------------- */
  function fillConfig() {
    var P = CFG.prices || {};
    $$('[data-price]').forEach(function (el) {
      var k = el.dataset.price;
      if (P[k]) { el.textContent = P[k]; el.parentElement.classList.remove('ph-price'); }
    });

    var PAY = CFG.pay || {};
    $$('[data-pay]').forEach(function (el) {
      var k = el.dataset.pay, v = PAY[k];
      el.textContent = v ? v : (lang === 'en' ? 'To be added' : 'يتحدد');
    });

    // optional stats (clients / years) — hidden until real numbers exist
    var S = CFG.stats || {};
    if (S.clients) $$('[data-key="clients"]').forEach(function (b) {
      b.dataset.count = String(S.clients).replace(/[^\d]/g, '');
      b.closest('.opt-stat').hidden = false;
    });
    if (S.years) $$('[data-key="years"]').forEach(function (b) {
      b.dataset.count = String(S.years).replace(/[^\d]/g, '');
      b.closest('.opt-stat').hidden = false;
    });

    // links
    var L = CFG.links || {};
    if (L.instagram) { var ig = $('#ig-link'); if (ig) ig.href = L.instagram; }
    if (L.facebook) { var fb = $('#foot-fb'); if (fb) { fb.href = L.facebook; fb.hidden = false; } }
    if (L.youtube) { var yt = $('#foot-yt'); if (yt) { yt.href = L.youtube; yt.hidden = false; } }

    // media
    var M = CFG.media || {};
    if (M.heroVideo) {
      var hv = $('#hero-video');
      hv.src = M.heroVideo; hv.hidden = false;
      hv.play().catch(function () {});
    }
    if (M.videos) {
      var slot = $('#vid-slot');
      slot.innerHTML = '<video src="' + M.videos + '" controls playsinline preload="metadata"></video>';
    }
    // placeholder-only blocks stay hidden until Adel sends the real content
    var hasFeedback = !!(M.feedback && M.feedback.length);
    var revSec = $('#reviews');
    var revLink = document.querySelector('#nav a[href="#reviews"]');
    if (revSec) revSec.hidden = !hasFeedback;
    if (revLink) revLink.hidden = !hasFeedback;
    var vidSec = $('#videos');
    if (vidSec) vidSec.hidden = !M.videos;
    if (M.taptap && (M.taptap.number || M.taptap.name)) {
      var tt = $('#taptap-line');
      tt.innerHTML = 'Tap Tap Send: <b>' + (M.taptap.number || '') + '</b>' +
        (M.taptap.name ? ' — ' + M.taptap.name : '');
      tt.hidden = false;
    }
  }

  /* ---------------- galleries ---------------- */
  function buildPeople(sel, list) {
    var box = $(sel);
    if (!box) return;
    box.innerHTML = '';
    (list || []).forEach(function (p) {
      var card = document.createElement('figure');
      card.className = 'tile person';
      var lb = lang === 'en' ? ['Before', 'After'] : ['قبل', 'بعد'];
      var inner = '<div class="person-head">' + p.name + '</div><div class="person-pairs">';
      (p.pairs || []).forEach(function (pr, i) {
        inner += '<div class="pair-block">' +
          '<div class="pair-imgs">' +
          '<button type="button" class="ph1" data-i="' + i + '"><img src="' + pr.before + '" alt="" loading="lazy"><span>' + lb[0] + '</span></button>' +
          '<button type="button" class="ph2" data-i="' + i + '"><img src="' + pr.after + '" alt="" loading="lazy"><span>' + lb[1] + '</span></button>' +
          '</div></div>';
      });
      inner += '</div>';
      card.innerHTML = inner;
      card.querySelectorAll('.ph1').forEach(function (b) {
        b.addEventListener('click', function () { openLightbox(p.pairs[+b.dataset.i].before); });
      });
      card.querySelectorAll('.ph2').forEach(function (b) {
        b.addEventListener('click', function () { openLightbox(p.pairs[+b.dataset.i].after); });
      });
      box.appendChild(card);
    });
  }

  function buildGallery(sel, list, labelAr, labelEn, kind) {
    var box = $(sel);
    if (!box) return;
    box.innerHTML = '';
    if (list && list.length) {
      list.forEach(function (item) {
        if (item && typeof item === 'object') {
          var p = document.createElement('figure');
          p.className = 'tile pair';
          var lb = lang === 'en' ? ['Before', 'After'] : ['قبل', 'بعد'];
          p.innerHTML = '<div class="pair-imgs"><button type="button" class="ph1"><img src="' + item.before + '" alt="" loading="lazy"><span>' + lb[0] + '</span></button>' +
            '<button type="button" class="ph2"><img src="' + item.after + '" alt="" loading="lazy"><span>' + lb[1] + '</span></button></div>' +
            (item.name ? '<figcaption>' + item.name + '</figcaption>' : '');
          p.querySelector('.ph1').addEventListener('click', function () { openLightbox(item.before); });
          p.querySelector('.ph2').addEventListener('click', function () { openLightbox(item.after); });
          box.appendChild(p);
          return;
        }
        var src = item;
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'tile';
        b.innerHTML = '<img src="' + src + '" alt="" loading="lazy">';
        b.addEventListener('click', function () { openLightbox(src); });
        box.appendChild(b);
      });
      return;
    }
    var n = kind === 'shots' ? 5 : 8;
    for (var i = 0; i < n; i++) {
      var d = document.createElement('div');
      d.className = 'tile ph';
      d.setAttribute('data-en', labelEn);
      d.setAttribute('data-ar', labelAr);
      d.textContent = lang === 'en' ? labelEn : labelAr;
      box.appendChild(d);
    }
  }

  function openLightbox(src) {
    var lb = $('#lightbox');
    $('#lightbox-img').src = src;
    lb.hidden = false;
    document.body.classList.add('modal-open');
  }

  /* ---------------- intro ---------------- */
  function intro() {
    var el = $('#intro');
    if (!el) return;
    var seen = false;
    try { seen = sessionStorage.getItem('nf_intro') === '1'; } catch (e) {}
    if (seen) { el.remove(); return; }
    try { sessionStorage.setItem('nf_intro', '1'); } catch (e) {}
    var t = setTimeout(close, 1500);
    function close() { clearTimeout(t); el.classList.add('out'); setTimeout(function () { el.remove(); }, 500); }
    var sk = $('#intro-skip');
    if (sk) sk.addEventListener('click', close);
  }

  /* ---------------- count up ---------------- */
  function countUp() {
    var els = $$('.cnt');
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target; io.unobserve(el);
        var target = parseInt(el.dataset.count || '0', 10) || 0;
        var suffix = el.dataset.suffix || '';
        if (!target) return;
        var t0 = performance.now(), dur = 1100;
        function step(now) {
          var p = Math.min(1, (now - t0) / dur);
          var v = Math.round(target * (1 - Math.pow(1 - p, 3)));
          el.textContent = v + suffix;
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    }, { threshold: .4 });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------------- reveal ---------------- */
  function reveal() {
    if (!('IntersectionObserver' in window)) return;
    var els = $$('.card, .step, .gal, .next-box, .abroad, .vid-slot');
    els.forEach(function (e) { e.classList.add('rv'); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: .12 });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------------- header / nav ---------------- */
  function chrome() {
    var hdr = $('#hdr');
    var onScroll = function () { hdr.classList.toggle('on', window.scrollY > 24); };
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

    var burger = $('#burger'), nav = $('#nav');
    if (burger) burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    $$('#nav a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('open'); });
    });
  }

  /* ---------------- modals ---------------- */
  function openModal(el) { el.hidden = false; document.body.classList.add('modal-open'); }
  function closeModal(el) { el.hidden = true; if (!$$('.modal:not([hidden])').length) document.body.classList.remove('modal-open'); }

  var PKG = {
    m1: { ar: 'Silver — شهر', en: 'Silver — 1 month', priceKey: 'm1' },
    m2: { ar: 'Gold — شهرين', en: 'Gold — 2 months', priceKey: 'm2' },
    m3: { ar: 'Platinum — 3 شهور', en: 'Platinum — 3 months', priceKey: 'm3' },
    m6: { ar: 'Master — 6 شهور', en: 'Master — 6 months', priceKey: 'm6' },
    m12: { ar: 'Challenger — 12 شهر', en: 'Challenger — 12 months', priceKey: 'm12' }
  };
  var pendingPkg = null;
  var currentPkgKey = null;

  function openPolicy(pkg) {
    pendingPkg = pkg || null;
    var m = $('#policy');
    var cb = $('#terms-ok');
    cb.checked = false;
    $('#terms-go').disabled = true;
    $('#terms-go').style.opacity = '.5';
    openModal(m);
  }

  function openPay(key) {
    var p = PKG[key]; if (!p) return;
    currentPkgKey = key;
    $('#pay-title').textContent = lang === 'en' ? p.en : p.ar;
    var price = (CFG.prices || {})[p.priceKey];
    var pe = $('#pay-price');
    pe.innerHTML = price ? (price + ' ' + (lang === 'en' ? 'EGP' : 'جنيه')) : '<span>' + (lang === 'en' ? '[price to be set]' : '[السعر يتحدد]') + '</span>';
    $('#pay-program').value = p.ar;
    $('#pay-msg').textContent = '';
    $('#pay-msg').className = 'msg';
    $('#pay-next').hidden = true;
    $$('.pay-m').forEach(function (b) { b.classList.remove('on'); });
    openModal($('#pay'));
  }

  /* ---------------- leads ---------------- */
  function postLead(data) {
    var L = CFG.lead || {};
    if (!L.formUrl || !L.entries) return Promise.resolve(true);
    var e = L.entries;
    var ev = /^استشارة/.test(data.type || '') ? 'consult_submit' : /^طلب دفع/.test(data.type || '') ? 'payment_method_click' : 'form_submit';
    track(ev, { program: data.program || '', method: data.method || '' });
    var details = [];
    if (data.price) details.push('السعر: ' + data.price);
    if (data.method) details.push('طريقة الدفع: ' + data.method);
    if (data.goal) details.push('الهدف: ' + data.goal);
    if (data.message) details.push('ملاحظات: ' + data.message);
    if (data.question) details.push('السؤال: ' + data.question);
    var body = new URLSearchParams();
    body.append(e.type, data.type || '');
    if (e.email) body.append(e.email, data.email || '');
    if (e.country) body.append(e.country, data.country || '');
    body.append(e.name, data.name || '');
    body.append(e.whatsapp, data.whatsapp || '');
    body.append(e.program, data.program || '');
    body.append(e.details, details.join(' | '));
    return fetch(L.formUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString()
    }).then(function () { return true; }).catch(function () { return false; });
  }

  function digits(s) { return (s || '').replace(/[^\d]/g, ''); }

  /* ---------------- payment flow ---------------- */
  function payFlow() {
    var form = $('#pay-form');
    if (!form) return;

    $$('.pay-m').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var name = form.elements['name'].value.trim();
        var wa = form.elements['whatsapp'].value.trim();
        var msg = $('#pay-msg');
        if (name.length < 3) { msg.className = 'msg err'; msg.textContent = lang === 'en' ? 'Enter your full name.' : 'اكتب اسمك الكامل.'; form.elements['name'].focus(); return; }
        if (digits(wa).length < 8) { msg.className = 'msg err'; msg.textContent = lang === 'en' ? 'Enter a valid WhatsApp number.' : 'اكتب رقم واتساب صحيح.'; form.elements['whatsapp'].focus(); return; }

        var country = (form.elements['country'] && form.elements['country'].value) || 'مصر';
        var method = btn.dataset.method;
        $$('.pay-m').forEach(function (b) { b.classList.remove('on'); });
        btn.classList.add('on');
        msg.className = 'msg'; msg.textContent = '';

        var program = $('#pay-program').value;
        var price = (CFG.prices || {})[currentPkgKey] || '';
        postLead({
          type: 'طلب دفع — من الموقع',
          name: name,
          whatsapp: wa,
          program: program,
          price: price || 'لسه مش محدد',
          method: method,
          country: country
        });

        var PAY = CFG.pay || {};
        var handle = PAY[method] || '';
        var labels = { instapay: 'InstaPay', vodafone: lang === 'en' ? 'Vodafone Cash' : 'فودافون كاش', telda: 'Telda' };
        var instr = $('#pay-instr');
        if (handle) {
          instr.innerHTML = (lang === 'en'
            ? 'Send the payment to <b>' + handle + '</b> via ' + labels[method] + ', then send the screenshot on WhatsApp.'
            : 'حوّل على <b>' + handle + '</b> عن طريق ' + labels[method] + '، وبعدها ابعت الاسكرين شوت على واتساب.');
          var copy = $('#pay-copy');
          copy.hidden = false;
          copy.onclick = function () {
            if (navigator.clipboard) navigator.clipboard.writeText(handle);
            copy.textContent = lang === 'en' ? 'Copied' : 'اتنسخ';
            setTimeout(function () { copy.textContent = lang === 'en' ? 'Copy' : 'انسخ'; }, 1600);
          };
        } else {
          instr.innerHTML = (lang === 'en'
            ? 'Payment details for <b>' + labels[method] + '</b> are not published yet. Message us on WhatsApp and we will send them right away.'
            : 'بيانات <b>' + labels[method] + '</b> لسه مش متاحة على الموقع. كلمنا على واتساب وهنبعتلك بيانات الدفع على طول.');
          $('#pay-copy').hidden = true;
        }

        var waMsg = (lang === 'en'
          ? 'Hi Next Phase, I want to pay for ' + program + ' via ' + labels[method] + '. Name: ' + name + '. Country: ' + country + '.'
          : 'أهلاً نيكست فيز، أنا عايز أدفع لبرنامج ' + program + ' عن طريق ' + labels[method] + '. الاسم: ' + name + '. البلد: ' + country + '.');
        var waBtn = $('#pay-wa');
        waBtn.setAttribute('href', waHref(waMsg));
        if (CFG.whatsapp) { waBtn.setAttribute('target', '_blank'); waBtn.setAttribute('rel', 'noopener'); }

        $('#pay-next').hidden = false;
      });
    });

    form.addEventListener('submit', function (e) { e.preventDefault(); });
  }

  /* ---------------- free consultation ---------------- */
  function consultFlow() {
    var m = $('#consult');
    if (!m) return;
    var form = $('#consult-form');
    var out = $('#consult-msg');
    var btn = $('#consult-go');

    function reset() {
      form.reset();
      out.className = 'msg';
      out.textContent = '';
      if (btn) {
        btn.type = 'submit';
        btn.disabled = false;
        btn.onclick = null;
        btn.textContent = lang === 'en' ? 'Send on WhatsApp' : 'ابعت على واتساب';
      }
    }

    $$('[data-consult]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        reset();
        openModal(m);
        track('consult_open', { link_location: (a.closest('section') || {}).id || 'page' });
        var f = form.elements['name'];
        if (f) setTimeout(function () { try { f.focus(); } catch (err) {} }, 60);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var en = lang === 'en';
      var name = form.elements['name'].value.trim();
      var wa = form.elements['whatsapp'].value.trim();
      var q = form.elements['question'].value.trim();
      var country = (form.elements['country'] && form.elements['country'].value) || 'مصر';
      function say(t, cls) { out.className = 'msg ' + (cls || 'ok'); out.textContent = t; }

      if (name.length < 3) return say(en ? 'Enter your full name.' : 'اكتب اسمك الكامل.', 'err');
      if (digits(wa).length < 8) return say(en ? 'Enter a valid WhatsApp number.' : 'اكتب رقم واتساب صحيح.', 'err');
      if (q.length < 3) return say(en ? 'Write the question you want to ask.' : 'اكتب السؤال اللي عايز تسأل عنه.', 'err');

      var msg = en
        ? 'Hi Next Phase, I want to book a free consultation.\nName: ' + name + '\nWhatsApp: ' + wa + '\nCountry: ' + country + '\nMy question: ' + q
        : 'أهلاً نيكست فيز، عايز أحجز استشارة مجانية.\nالاسم: ' + name + '\nرقم الواتساب: ' + wa + '\nالبلد: ' + country + '\nسؤالي: ' + q;
      var last = window.NF_LAST_RESULT;
      if (last) {
        msg += en
          ? '\nCalculator result: weight ' + last.w + ' kg, height ' + last.h + ' cm, goal ' + last.goalEn + ', maintenance ' + last.keep + ' kcal, target ' + last.target + ' kcal.'
          : '\nنتيجة الحاسبة: الوزن ' + last.w + ' كجم، الطول ' + last.h + ' سم، الهدف ' + last.goalAr + '، الثبات ' + last.keep + ' سعرة، الهدف ' + last.target + ' سعرة.';
      }

      // open WhatsApp inside the click gesture so popup blockers allow it
      window.open(waHref(msg), '_blank');
      track('whatsapp_click', { link_location: 'consult_modal' });

      postLead({
        type: 'استشارة مجانية — من الموقع',
        name: name,
        whatsapp: wa,
        program: 'استشارة مجانية',
        country: country,
        question: q
      });

      say(en
        ? 'Saved. WhatsApp should be open with your message — just tap send. If it did not open, use the button below.'
        : 'اتسجل. واتساب المفروض يكون فتح برسالتك — بس تدوس إرسال. لو مفتحش، استخدم الزرار اللي تحت.');

      if (btn) {
        btn.type = 'button';
        btn.textContent = en ? 'Open WhatsApp again' : 'افتح واتساب تاني';
        btn.onclick = function (ev) { ev.preventDefault(); window.open(waHref(msg), '_blank'); };
      }
    });
  }

  /* ---------------- apply form ---------------- */
  function applyForm() {
    var form = $('#apply-form');
    if (!form) return;
    var out = $('#form-msg');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var en = lang === 'en';
      var name = form.elements['name'].value.trim();
      var wa = form.elements['whatsapp'].value.trim();
      var goal = form.elements['goal'].value.trim();
      var country = (form.elements['country'] && form.elements['country'].value) || 'مصر';
      var consent = form.elements['consent'].checked;
      var bot = form.elements['bot-field'];
      if (bot && bot.value) return;

      function say(t, cls) { out.className = 'msg ' + (cls || 'ok'); out.textContent = t; }

      if (name.length < 3) return say(en ? 'Enter your full name.' : 'اكتب اسمك الكامل.', 'err');
      if (digits(wa).length < 8) return say(en ? 'Enter a valid WhatsApp number.' : 'اكتب رقم واتساب صحيح.', 'err');
      if (goal.length < 3) return say(en ? 'Tell us your main goal.' : 'قولنا هدفك الأساسي.', 'err');
      if (!consent) return say(en ? 'Please agree to be contacted first.' : 'لازم توافق على التواصل الأول.', 'err');

      var btn = form.querySelector('button[type="submit"]');
      var label = btn.textContent;
      btn.disabled = true;
      btn.textContent = en ? 'Sending…' : 'بتبعت…';

      postLead({
        type: 'استفسار من الفورم',
        name: name,
        whatsapp: wa,
        program: form.elements['program'].value,
        country: country,
        goal: goal,
        message: form.elements['message'].value
      }).then(function () {
        say(en
          ? 'Your request is in. We will message you on WhatsApp as soon as we can.'
          : 'وصلنا طلبك. هنكلمك على واتساب في أقرب وقت.');
        form.reset();
      }).catch(function () {
        say(en
          ? 'Something went wrong. Message us on WhatsApp instead.'
          : 'حصلت مشكلة. كلمنا على واتساب بدل الفورم.', 'err');
      }).then(function () {
        btn.disabled = false;
        btn.textContent = label;
      });
    });
  }

  /* ---------------- boot ---------------- */
  function boot() {
    fillConfig();
    startAnalytics();

    // language: remembered choice wins
    try { lang = localStorage.getItem('nf_lang') || 'ar'; } catch (e) {}
    applyLang();
    var lb = $('#lang');
    if (lb) lb.addEventListener('click', function () {
      lang = lang === 'ar' ? 'en' : 'ar';
      try { localStorage.setItem('nf_lang', lang); } catch (e) {}
      applyLang();
      fillConfig();
      buildPeople('#gal-results', (CFG.media || {}).people);
      buildGallery('#gal-feedback', (CFG.media || {}).feedback, '[رسالة من عميل]', '[Client message]', 'shots');
    });

    buildPeople('#gal-results', (CFG.media || {}).people);
    buildGallery('#gal-feedback', (CFG.media || {}).feedback, '[رسالة من عميل]', '[Client message]', 'shots');

    chrome(); payFlow(); consultFlow(); applyForm(); intro(); countUp(); reveal();

    // package buttons → policy gate → payment modal
    $$('[data-pkg]').forEach(function (b) {
      b.addEventListener('click', function () { openPolicy(b.dataset.pkg); });
    });
    var cb = $('#terms-ok'), go = $('#terms-go');
    if (cb) cb.addEventListener('change', function () {
      go.disabled = !cb.checked;
      go.style.opacity = cb.checked ? '1' : '.5';
    });
    if (go) go.addEventListener('click', function () {
      if (!cb.checked) return;
      var pkg = pendingPkg;
      closeModal($('#policy'));
      if (pkg) openPay(pkg);
    });
    var tl = $('#open-terms');
    if (tl) tl.addEventListener('click', function () { openPolicy(null); });


    // hero 90-day challenge → the 3-month (Platinum) package
    var challengeTimer = null;
    function showChallengeNote() {
      var t = $('#challenge-note');
      if (!t) {
        t = document.createElement('div');
        t.id = 'challenge-note';
        t.className = 'challenge-note';
        t.setAttribute('role', 'status');
        document.body.appendChild(t);
      }
      t.innerHTML = lang === 'en'
        ? 'The 3-month plan is <b>the 90-day challenge</b> — the Platinum card below.'
        : 'باقة الـ3 شهور هي <b>تحدي الـ90 يوم</b> — كارت Platinum اللي تحت.';
      t.classList.add('on');
    }
    $$('[data-challenge]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var card = $('.tier-card.rank-platinum');
        if (!card) return;
        e.preventDefault();
        $$('.tier-card.challenge-hit').forEach(function (c) { c.classList.remove('challenge-hit'); });
        card.classList.add('challenge-hit');
        try { card.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (err) { card.scrollIntoView(); }
        // photos above can still be loading and shift the page, so re-centre once the layout settles
        [900, 1800].forEach(function (ms) {
          setTimeout(function () {
            var r = card.getBoundingClientRect();
            if (Math.abs(r.top - (window.innerHeight - r.height) / 2) > 90) card.scrollIntoView({ behavior: 'auto', block: 'center' });
          }, ms);
        });
        showChallengeNote();
        track('challenge_click', { link_location: 'hero' });
        if (challengeTimer) clearTimeout(challengeTimer);
        challengeTimer = setTimeout(function () {
          card.classList.remove('challenge-hit');
          var t = $('#challenge-note');
          if (t) t.classList.remove('on');
        }, 7000);
      });
    });

    // close handlers
    $$('[data-close]').forEach(function (b) {
      b.addEventListener('click', function () { closeModal(b.closest('.modal')); });
    });
    $$('.modal').forEach(function (m) {
      m.addEventListener('click', function (e) { if (e.target === m) closeModal(m); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      $$('.modal:not([hidden])').forEach(closeModal);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
