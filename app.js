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
      if (tt) {
        tt.innerHTML = 'Tap Tap Send: <b>' + (M.taptap.number || '') + '</b>' +
          (M.taptap.name ? ' — ' + M.taptap.name : '');
        tt.hidden = false;
      }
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
    m1: { ar: 'باقة شهر واحد', en: '1-month package', priceKey: 'm1' },
    m2: { ar: 'باقة شهرين', en: '2-month package', priceKey: 'm2' },
    m3: { ar: 'باقة 3 شهور', en: '3-month package', priceKey: 'm3' },
    m6: { ar: 'باقة 6 شهور', en: '6-month package', priceKey: 'm6' },
    m12: { ar: 'باقة 12 شهر', en: '12-month package', priceKey: 'm12' }
  };
  var currentPkgKey = null;

  /* the terms on their own (footer link) — the buy flow carries them inside the payment modal */
  function openPolicy() {
    var m = $('#policy');
    if (!m) return;
    var cb = $('#terms-ok');
    var agree = cb ? cb.closest('.check') : null;
    var go = $('#terms-go');
    if (agree) agree.hidden = true;
    if (go) go.hidden = true;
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
    var tokReset = $('#pay-terms-ok');
    if (tokReset) tokReset.checked = false;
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
        var tok = $('#pay-terms-ok');
        if (tok && !tok.checked) {
          msg.className = 'msg err';
          msg.textContent = lang === 'en' ? 'Read and accept the terms first.' : 'اقرأ الشروط ووافق عليها الأول.';
          return;
        }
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

        var labels = { instapay: 'InstaPay', vodafone: lang === 'en' ? 'Vodafone Cash' : 'فودافون كاش', telda: 'Telda' };
        var instr = $('#pay-instr');
        if (instr) {
          instr.textContent = lang === 'en'
            ? 'We send the payment number inside the chat. Tap the button and send the message.'
            : 'هنبعتلك رقم الدفع في الشات. دوس الزرار وابعت الرسالة.';
        }

        var waMsg = (lang === 'en'
          ? 'Hi Next Phase, I want to pay for ' + program + ' via ' + labels[method] + '. Name: ' + name + '. My WhatsApp: ' + wa + '. Country: ' + country + '. Please send me the payment number.'
          : 'أهلاً نيكست فيز، أنا عايز أدفع لبرنامج ' + program + ' عن طريق ' + labels[method] + '. الاسم: ' + name + '. رقمي: ' + wa + '. البلد: ' + country + '. ابعتولي رقم الدفع.');
        var waBtn = $('#pay-wa');
        if (waBtn) {
          waBtn.setAttribute('href', waHref(waMsg));
          waBtn.setAttribute('target', '_blank');
          waBtn.setAttribute('rel', 'noopener');
        }

        $('#pay-next').hidden = false;
        // hand the buyer straight to WhatsApp inside the click gesture
        try { window.open(waHref(waMsg), '_blank'); } catch (err) {}
      });
    });

    form.addEventListener('submit', function (e) { e.preventDefault(); });
  }

  /* ---------------- free program → the form ---------------- */
  function goToForm(program) {
    var sec = document.getElementById('apply');
    var form = $('#apply-form');
    if (!form) return;
    var en = lang === 'en';
    try {
      var sel = form.elements['program'];
      if (sel && program) {
        for (var i = 0; i < sel.options.length; i++) {
          if (sel.options[i].value === program) { sel.selectedIndex = i; break; }
        }
      }
      var last = window.NF_LAST_RESULT;
      var msg = form.elements['message'];
      if (last && msg && !msg.value) {
        msg.value = en
          ? 'Calculator result: weight ' + last.w + ' kg, height ' + last.h + ' cm, goal ' + last.goalEn + ', maintenance ' + last.keep + ' kcal, target ' + last.target + ' kcal.'
          : 'نتيجة الحاسبة: الوزن ' + last.w + ' كجم، الطول ' + last.h + ' سم، الهدف ' + last.goalAr + '، الثبات ' + last.keep + ' سعرة، الهدف ' + last.target + ' سعرة.';
      }
    } catch (err) {}
    if (sec) { try { sec.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (err) { sec.scrollIntoView(); } }
    setTimeout(function () {
      var n = form.elements['name'];
      if (n) { try { n.focus({ preventScroll: true }); } catch (err) { n.focus(); } }
    }, 420);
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

      var programVal = form.elements['program'].value;
      var isTrial = /\u062a\u062c\u0631\u0628\u0629/.test(programVal);
      var waBox = $('#form-wa');
      if (waBox) waBox.hidden = true;

      postLead({
        type: isTrial ? 'تجربة مجانية — من الموقع' : 'استفسار من الفورم',
        name: name,
        whatsapp: wa,
        program: programVal,
        country: country,
        goal: goal,
        message: form.elements['message'].value
      }).then(function () {
        if (isTrial) {
          var tmsg = en
            ? 'Hi Next Phase, I filled the form on the website and I want to try the program for free. Name: ' + name + ' — WhatsApp: ' + wa + ' — Country: ' + country + ' — Goal: ' + goal
            : 'أهلاً نيكست فيز، أنا ملاّ الفورم على الموقع وعايز أجرّب البرنامج مجانًا. الاسم: ' + name + ' — واتساب: ' + wa + ' — البلد: ' + country + ' — الهدف: ' + goal;
          var wbtn = $('#form-wa-btn');
          if (wbtn) {
            wbtn.setAttribute('href', waHref(tmsg));
            wbtn.setAttribute('target', '_blank');
            wbtn.setAttribute('rel', 'noopener');
          }
          if (waBox) waBox.hidden = false;
          // the green handoff box carries the instruction, so no duplicate line above it
          out.className = 'msg';
          out.textContent = '';
        } else {
          say(en
            ? 'Your request is in. We will message you on WhatsApp as soon as we can.'
            : 'وصلنا طلبك. هنكلمك على واتساب في أقرب وقت.');
        }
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

    chrome(); payFlow(); applyForm(); intro(); countUp(); reveal();

    // buy now → the payment modal directly (terms live inside it)
    $$('[data-pkg]').forEach(function (b) {
      b.addEventListener('click', function () { openPay(b.dataset.pkg); });
    });

    // one copy of the terms: the footer modal's text is mirrored into the payment modal
    var tb = $('#pay-terms-body'), tsrc = $('#policy .terms-body');
    if (tb && tsrc) tb.innerHTML = tsrc.innerHTML;

    // free program: always the form, and the visitor fills it
    $$('[data-try]').forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.preventDefault();
        var trial = b.getAttribute('data-try') === 'trial';
        goToForm(trial ? 'تجربة مجانية 14 يوم' : 'استشارة مجانية');
        track('form_open', { link_location: (b.closest('section') || {}).id || 'page', mode: trial ? 'trial' : 'consult' });
      });
    });
    var tl = $('#open-terms');
    if (tl) tl.addEventListener('click', function () { openPolicy(); });

    // hero anchors: land on their card even when the first tap comes while the page is still settling
    $$('a[href="#free-consult"], a[href="#pkg-3m"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = (a.getAttribute('href') || '').slice(1);
        var t = id && document.getElementById(id);
        if (!t) return;
        e.preventDefault();
        try { history.replaceState(null, '', '#' + id); } catch (err) { location.hash = '#' + id; }
        var cancelled = false;
        var stop = function () { cancelled = true; };
        ['wheel', 'touchstart', 'keydown'].forEach(function (ev) {
          window.addEventListener(ev, stop, { passive: true, once: true });
        });
        var go = function () {
          try { t.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (err) { t.scrollIntoView(); }
        };
        go();
        [420, 1000].forEach(function (ms) {
          setTimeout(function () {
            if (cancelled) return;
            var r = t.getBoundingClientRect();
            if (Math.abs(r.top - 96) > 12) go();
          }, ms);
        });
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
