(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  function en() { return document.documentElement.lang === 'en'; }
  var DATA = null, FLAT = [];

  function build() {
    var sel = $('#food-pick');
    if (!sel || !DATA) return;
    var keep = sel.selectedIndex;
    sel.innerHTML = '';
    FLAT = [];
    DATA.groups.forEach(function (g) {
      var og = document.createElement('optgroup');
      og.label = g.ar;
      g.items.forEach(function (it) {
        FLAT.push(it);
        var o = document.createElement('option');
        o.value = String(FLAT.length - 1);
        o.textContent = en() ? it.en : it.ar;
        og.appendChild(o);
      });
      sel.appendChild(og);
    });
    if (keep >= 0) sel.selectedIndex = Math.min(keep, FLAT.length - 1);
    update();
  }

  function update() {
    var sel = $('#food-pick'), qty = $('#food-qty'), out = $('#food-kcal'), hint = $('#food-hint');
    if (!sel || !FLAT.length || !out) return;
    var it = FLAT[parseInt(sel.value, 10)] || FLAT[0];
    var g = parseFloat(qty.value);
    if (!(g > 0)) { out.textContent = '—'; }
    else { out.textContent = String(Math.round(g * it.kcal / 100)); }
    if (hint) {
      if (it.piece) hint.textContent = (en() ? 'One piece ≈ ' : 'القطعة الواحدة ≈ ') + it.piece + (en() ? ' g' : ' جم');
      else hint.textContent = (en() ? 'Calories per 100 g: ' : 'السعرات لكل 100 جم: ') + it.kcal;
    }
  }

  function need() {
    var w = parseFloat($('#n-w').value), h = parseFloat($('#n-h').value), a = parseFloat($('#n-a').value);
    var msg = $('#n-msg'), res = $('#n-res');
    function say(t) { msg.textContent = t; msg.className = 'calc-msg err'; res.hidden = true; }
    if (!(w >= 30 && w <= 250)) return say(en() ? 'Enter a weight between 30 and 250 kg.' : 'اكتب وزن بين 30 و250 كجم.');
    if (!(h >= 120 && h <= 220)) return say(en() ? 'Enter a height between 120 and 220 cm.' : 'اكتب طول بين 120 و220 سم.');
    if (!(a >= 14 && a <= 90)) return say(en() ? 'Enter an age between 14 and 90.' : 'اكتب سن بين 14 و90 سنة.');
    msg.textContent = ''; msg.className = 'calc-msg';
    var sex = $('#n-sex').value, act = parseFloat($('#n-act').value), goal = $('#n-goal').value;
    var bmr = 10 * w + 6.25 * h - 5 * a + (sex === 'm' ? 5 : -161);
    var keep = bmr * act;
    var delta = goal === 'lose' ? -500 : goal === 'gain' ? 500 : 0;
    var target = Math.max(1200, keep + delta);
    var u = en() ? ' kcal' : ' سعرة';
    $('#n-keep').textContent = Math.round(keep) + u;
    $('#n-target').textContent = Math.round(target) + u;
    $('#n-goal-label').textContent = en()
      ? (goal === 'lose' ? 'To lose weight' : goal === 'gain' ? 'To gain weight' : 'To stay the same')
      : (goal === 'lose' ? 'للتخسيس' : goal === 'gain' ? 'للزيادة' : 'للثبات');
    res.hidden = false;
    var goalAr = goal === 'lose' ? 'تخسيس' : goal === 'gain' ? 'زيادة' : 'ثبات';
    var goalEn = goal === 'lose' ? 'lose weight' : goal === 'gain' ? 'gain weight' : 'stay the same';
    window.NF_LAST_RESULT = { w: w, h: h, goalAr: goalAr, goalEn: goalEn, keep: Math.round(keep), target: Math.round(target) };
    var waBtn = $('#calc-wa');
    if (waBtn) {
      var txt = en()
        ? 'Hi Next Phase, I used the calculator on your site.\nWeight: ' + w + ' kg\nHeight: ' + h + ' cm\nGoal: ' + goalEn + '\nMaintenance: ' + Math.round(keep) + ' kcal\nTarget: ' + Math.round(target) + ' kcal\nI want to know which program fits me.'
        : 'أهلاً نيكست فيز، حسبت احتياجي على الموقع.\nالوزن: ' + w + ' كجم\nالطول: ' + h + ' سم\nالهدف: ' + goalAr + '\nسعرات الثبات: ' + Math.round(keep) + '\nسعرات الهدف: ' + Math.round(target) + '\nعايز أعرف البرنامج المناسب ليا.';
      waBtn.href = 'https://wa.me/' + (((window.NF || {}).whatsapp || '').replace(/[^0-9]/g, '')) + '?text=' + encodeURIComponent(txt);
      waBtn.hidden = false;
    }
  }


  function post(d) {
    var L = (window.NF || {}).lead || {};
    if (!L.formUrl || !L.entries) return;
    var e = L.entries, body = new URLSearchParams();
    body.append(e.type, d.type || '');
    if (e.email) body.append(e.email, d.email || '');
    body.append(e.name, d.name || '');
    body.append(e.whatsapp, d.whatsapp || '');
    if (e.country) body.append(e.country, d.country || '');
    body.append(e.program, d.program || '');
    body.append(e.details, d.details || '');
    try {
      fetch(L.formUrl, {
        method: 'POST', mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString()
      });
    } catch (err) {}
  }

  function gate() {
    var sec = document.getElementById('calculator');
    var form = document.getElementById('gate-form');
    if (!sec || !form) return;
    var done = false;
    try { done = localStorage.getItem('nf_calc_lead') === '1'; } catch (e) {}
    if (done) { sec.classList.remove('gated'); return; }
    sec.classList.add('gated');
    var msg = document.getElementById('gate-msg');
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var n = document.getElementById('g-name').value.trim();
      var p = document.getElementById('g-phone').value.replace(/[^0-9]/g, '');
      var m = document.getElementById('g-email').value.trim();
      function err(t) { msg.textContent = t; msg.className = 'calc-msg err'; }
      if (n.length < 3) return err(en() ? 'Write your full name.' : 'اكتب اسمك الكامل.');
      if (p.length < 10 || p.length > 15) return err(en() ? 'Write a valid mobile number.' : 'اكتب رقم موبايل صحيح.');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m)) return err(en() ? 'Write a valid email.' : 'اكتب إيميل صحيح.');
      msg.textContent = ''; msg.className = 'calc-msg';
      var cy = document.getElementById('g-country');
      post({ type: 'حاسبة السعرات — من الموقع', name: n, whatsapp: p, email: m, country: (cy && cy.value) || 'مصر', program: '', details: 'فتح الحاسبة' });
      try { localStorage.setItem('nf_calc_lead', '1'); } catch (e) {}
      sec.classList.remove('gated');
    });
  }

  function tabs() {
    var bf = $('#tab-food'), bn = $('#tab-need'), pf = $('#panel-food'), pn = $('#panel-need');
    if (!bf || !bn) return;
    function pick(which) {
      var food = which === 'food';
      bf.classList.toggle('on', food); bn.classList.toggle('on', !food);
      bf.setAttribute('aria-selected', food ? 'true' : 'false');
      bn.setAttribute('aria-selected', food ? 'false' : 'true');
      pf.hidden = !food; pn.hidden = food;
    }
    bf.addEventListener('click', function () { pick('food'); });
    bn.addEventListener('click', function () { pick('need'); });
  }

  function init() {
    gate();
    tabs();
    var sel = $('#food-pick'), qty = $('#food-qty'), go = $('#n-go');
    if (sel) sel.addEventListener('change', update);
    if (qty) qty.addEventListener('input', update);
    if (go) go.addEventListener('click', need);
    var lb = $('#lang');
    if (lb) lb.addEventListener('click', function () { setTimeout(build, 0); });
    if (window.NF_FOODS) { DATA = window.NF_FOODS; build(); return; }
    fetch('foods.json').then(function (r) { return r.json(); }).then(function (d) {
      DATA = d; build();
    }).catch(function () {
      var hint = $('#food-hint');
      if (hint) hint.textContent = en() ? 'Food list could not load.' : 'قاعدة الأكل مش راضية تتحمل.';
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
