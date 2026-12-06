(function () {
  var lang = localStorage.getItem('nf_lang') || 'ar';
  var docEl = document.documentElement;

  function applyLang() {
    docEl.lang = lang;
    docEl.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-en]').forEach(function (el) {
      if (!el.dataset.ar) el.dataset.ar = el.textContent;
      el.textContent = lang === 'en' ? el.dataset.en : el.dataset.ar;
    });
    document.querySelectorAll('[data-ph-ar]').forEach(function (el) {
      el.placeholder = lang === 'en' ? (el.dataset.phEn || '') : el.dataset.phAr;
    });
    var b = document.getElementById('lang');
    if (b) b.textContent = lang === 'ar' ? 'EN' : 'عربي';
    document.title = lang === 'en'
      ? 'Next Phase — online training with Coach Abdalla'
      : 'نيكست فيز | Next Phase — تدريب أونلاين مع كوتش عبدالله';
  }

  document.addEventListener('DOMContentLoaded', function () {
    applyLang();

    var langBtn = document.getElementById('lang');
    if (langBtn) langBtn.addEventListener('click', function () {
      lang = lang === 'ar' ? 'en' : 'ar';
      localStorage.setItem('nf_lang', lang);
      applyLang();
    });

    var burger = document.getElementById('burger');
    var nav = document.getElementById('nav');
    if (burger) burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav && nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('open');
        burger && burger.setAttribute('aria-expanded', 'false');
      });
    });

    var hdr = document.getElementById('hdr');
    function onScroll() {
      if (window.scrollY > 24) hdr.classList.add('on'); else hdr.classList.remove('on');
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // reveal on scroll
    var targets = document.querySelectorAll('.card,.step,.shot,.strip,h2,.sub,.stats,.about,.apply-wrap,.cta-band .wrap');
    targets.forEach(function (el) { el.classList.add('rv'); });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      targets.forEach(function (el) { io.observe(el); });
      // fail-safe: never leave content invisible
      setTimeout(function () { targets.forEach(function (el) { el.classList.add('in'); }); }, 1400);
    } else {
      targets.forEach(function (el) { el.classList.add('in'); });
    }

    // form
    var form = document.getElementById('apply-form');
    var msg = document.getElementById('form-msg');
    function say(text, kind) {
      if (!msg) return;
      msg.textContent = text;
      msg.className = 'msg ' + (kind || '');
    }
    var params = new URLSearchParams(location.search);
    if (params.get('sent') === '1' && msg) {
      say(lang === 'en'
        ? 'Your request is in. We will message you on WhatsApp as soon as we can.'
        : 'وصلنا طلبك. هنكلمك على واتساب في أقرب وقت.', 'ok');
    }

    if (form) form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var en = lang === 'en';
      var name = form.elements['name'].value.trim();
      var wa = form.elements['whatsapp'].value.trim();
      var goal = form.elements['goal'].value.trim();
      var consent = form.elements['consent'].checked;
      if (name.length < 3) return say(en ? 'Enter your full name.' : 'اكتب اسمك الكامل.', 'err');
      if (wa.replace(/[^\d]/g, '').length < 8) return say(en ? 'Enter a valid WhatsApp number.' : 'اكتب رقم واتساب صحيح.', 'err');
      if (goal.length < 3) return say(en ? 'Tell us your main goal.' : 'قولنا هدفك الأساسي.', 'err');
      if (!consent) return say(en ? 'Please agree to be contacted first.' : 'لازم توافق على التواصل الأول.', 'err');

      var btn = form.querySelector('button[type="submit"]');
      var label = btn.textContent;
      btn.disabled = true;
      btn.textContent = en ? 'Sending…' : 'بتبعت…';
      say('');

      var payload = {
        name: name,
        whatsapp: wa,
        program: form.elements['program'].value,
        goal: goal,
        message: form.elements['message'].value,
        _subject: 'استفسار جديد من موقع نيكست فيز',
        _template: 'table',
        _captcha: 'false',
        _honey: form.elements['bot-field'] ? form.elements['bot-field'].value : ''
      };
      fetch('https://formsubmit.co/ajax/e1a7405fbdfca784a0388027642604f9', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      }).then(function (r) {
        if (!r.ok) throw new Error('http ' + r.status);
        return r.json();
      }).then(function (j) {
        form.reset();
        say(en
          ? 'Your request is in. We will message you on WhatsApp as soon as we can.'
          : 'وصلنا طلبك. هنكلمك على واتساب في أقرب وقت.', 'ok');
      }).catch(function () {
        say(en
          ? 'Something went wrong. Try again, or message us on Instagram.'
          : 'حصلت مشكلة. جرب تاني أو كلمنا على إنستجرام.', 'err');
      }).then(function () {
        btn.disabled = false;
        btn.textContent = label;
      });
    });
  });
})();
