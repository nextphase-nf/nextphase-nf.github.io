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
