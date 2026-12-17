/* MJC A/B testing (2026-12-17). Dependency-free, loaded synchronously in <head> so
   variants render with no flicker. How-to: scripts/AB-TESTING.md.
   - variants[0] is CONTROL. Control markup stays in the HTML, so no-JS visitors and bots see it.
   - Sticky per visitor: localStorage + 90-day first-party cookie "mjc_ab".
   - QA force: ?ab_<id>=<variant> (sticks for that browser; ?ab_<id>=reset clears it).
   - Exposes window.MJC_AB = {id: variant}; tags Clarity; fires Meta custom ABExposure once per session. */
(function () {
  var CONFIG = {
    enabled: true,                       // global kill switch: false = everyone sees control, nothing tagged
    experiments: [
      { id: 'hero_h1', enabled: true, variants: ['a', 'b'], weights: [50, 50], holdout: 0 }
      // holdout: % of visitors kept out of the test entirely (see control, not tagged). 0 = none, 100 = test off.
    ]
  };
  var w = window, d = document, KEY = 'mjc_ab', out = {};
  w.MJC_AB = out;
  w.mjcAbApply = function () {};
  if (!CONFIG.enabled) return;
  if (/bot|crawl|spider|slurp|mediapartners|lighthouse|headless|preview/i.test(navigator.userAgent || '')) return;

  var store = {};
  try { store = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) {}
  if (!Object.keys(store).length) {
    try { var m = d.cookie.match(/(?:^|; )mjc_ab=([^;]*)/); if (m) store = JSON.parse(decodeURIComponent(m[1])) || {}; } catch (e) {}
  }
  var q = {};
  try { q = new URLSearchParams(location.search); } catch (e) { q = { get: function () { return null; } }; }

  function pick(ex) {
    var r = Math.random() * 100;
    if (r < (ex.holdout || 0)) return 'holdout';
    var ws = ex.weights || [], tot = 0, i;
    for (i = 0; i < ex.variants.length; i++) tot += (ws[i] == null ? 1 : ws[i]);
    r = Math.random() * tot;
    for (i = 0; i < ex.variants.length; i++) { r -= (ws[i] == null ? 1 : ws[i]); if (r < 0) return ex.variants[i]; }
    return ex.variants[0];
  }

  var css = '', forced = false;
  CONFIG.experiments.forEach(function (ex) {
    if (ex.enabled === false) { delete store[ex.id]; return; }
    var f = q.get('ab_' + ex.id), v = store[ex.id];
    if (f === 'reset') { v = null; }
    else if (f && ex.variants.indexOf(f) > -1) { v = f; forced = true; }
    if (v !== 'holdout' && ex.variants.indexOf(v) < 0) v = pick(ex);
    store[ex.id] = v;
    if (v === 'holdout') return;
    out[ex.id] = v;
    d.documentElement.dataset['ab_' + ex.id] = v;
    // Show the matching [data-ab="id:variant"], hide the other arms (CSS, so it applies before paint).
    css += '[data-ab^="' + ex.id + ':"]:not([data-ab="' + ex.id + ':' + v + '"]):not(template){display:none!important}';
  });

  try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {}
  try { d.cookie = KEY + '=' + encodeURIComponent(JSON.stringify(store)) + '; max-age=' + (90 * 86400) + '; path=/; SameSite=Lax' + (location.protocol === 'https:' ? '; Secure' : ''); } catch (e) {}
  if (css) { var s = d.createElement('style'); s.textContent = css; (d.head || d.documentElement).appendChild(s); }

  // Text swap: <template data-ab="id:variant"> placed right after an element with data-ab-slot="id".
  // The slot (e.g. the one <h1>) keeps control markup; a non-control visitor gets the template's content.
  w.mjcAbApply = function () {
    Object.keys(out).forEach(function (id) {
      var slot = d.querySelector('[data-ab-slot="' + id + '"]');
      var t = d.querySelector('template[data-ab="' + id + ':' + out[id] + '"]');
      if (slot && t && !slot.getAttribute('data-ab-done')) {
        slot.innerHTML = t.innerHTML;
        slot.setAttribute('data-ab-done', out[id]);
      }
    });
  };
  d.addEventListener('DOMContentLoaded', w.mjcAbApply);

  // Analytics: Clarity custom tags (the stub queues calls until Clarity loads) + Meta custom event.
  w.clarity = w.clarity || function () { (w.clarity.q = w.clarity.q || []).push(arguments); };
  Object.keys(out).forEach(function (id) {
    try { w.clarity('set', 'ab_' + id, out[id]); } catch (e) {}
  });
  if (forced) { try { w.clarity('set', 'ab_qa', 'forced'); } catch (e) {} }
  function fbExposure() {
    if (typeof w.fbq !== 'function') return false;
    Object.keys(out).forEach(function (id) {
      var k = 'mjc_ab_x_' + id;
      try { if (sessionStorage.getItem(k)) return; sessionStorage.setItem(k, '1'); } catch (e) {}
      try { w.fbq('trackCustom', 'ABExposure', { experiment: id, variant: out[id], forced: forced ? 'yes' : 'no' }); } catch (e) {}
    });
    return true;
  }
  if (!fbExposure()) w.addEventListener('load', fbExposure);
})();
