/* The Job Calls Playbook, web reader gate (2026-12-17).
   Chapter 1 is open. Chapters 2-8 unlock after first name + email, which post to the same
   GHL workflow as /playbook/ ("01.5 Lead | Playbook Opt-In"). Unlock persists per device.
   Links from the opt-in page and Email 1 carry ?k=jc, which unlocks without the form.
   This is a soft gate: the text is in the page source. That is on purpose (lead magnet, not paywall). */
(function () {
  var WEBHOOK = 'https://services.leadconnectorhq.com/hooks/X6hS5G8dcD7NqDBOVDNP/webhook-trigger/7fc86d04-9e34-4e59-876b-0f76da40b571';
  var KEY = 'mjc_pb_unlocked';
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var root = document.getElementById('pbr');
  if (!root) return;

  function track(name, data) {
    try { if (typeof window.fbq === 'function') fbq('trackCustom', name, data || {}); } catch (x) {}
    try { if (window.mjcJourney) mjcJourney.track('cta_click', { label: name + ' ' + JSON.stringify(data || {}) }); } catch (x) {}
  }

  function unlock(how) {
    root.classList.add('unlocked');
    try { localStorage.setItem(KEY, '1'); } catch (x) {}
    if (how) track('PlaybookUnlock', { via: how });
  }

  var q = '';
  try { q = location.search; } catch (x) {}
  var stored = false;
  try { stored = localStorage.getItem(KEY) === '1'; } catch (x) {}
  if (/[?&]k=jc(&|$)/.test(q)) unlock(stored ? '' : 'link');
  else if (stored) unlock('');

  var form = document.getElementById('pbrForm');
  var err = document.getElementById('pbrErr');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var first = (form.first_name.value || '').trim();
    var email = (form.email.value || '').trim();
    if (form.website && form.website.value) { unlock(''); return; }   // honeypot: pretend, send nothing
    if (!first || !EMAIL_RE.test(email)) { err.style.display = 'block'; (first ? form.email : form.first_name).focus(); return; }
    err.style.display = 'none';
    var payload = { first_name: first, email: email, source: 'playbook', page: location.pathname };
    try {
      var p = new URLSearchParams(location.search);
      ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'gclid'].forEach(function (k) { var v = p.get(k); if (v) payload[k] = v; });
    } catch (x) {}
    try {
      // GHL only parses urlencoded from a browser (JSON under no-cors is downgraded and dropped).
      fetch(WEBHOOK, { method: 'POST', mode: 'no-cors', keepalive: true,
        headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
        body: new URLSearchParams(payload).toString() }).catch(function () {});
    } catch (x) {}
    track('PlaybookDownload', { content_name: 'job-calls-playbook', where: 'reader-gate' });
    unlock('form');
    var ch2 = document.getElementById('ch2');
    if (ch2) setTimeout(function () { ch2.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 150);
  });

  // Print / save as PDF (buttons only show once unlocked).
  document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-print]') : null;
    if (!b) return;
    e.preventDefault();
    track('PlaybookPrint', { where: b.getAttribute('data-print') });
    window.print();
  });

  // Which chapters get read (fires once per chapter per visit).
  if ('IntersectionObserver' in window) {
    var seen = {};
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var id = en.target.id;
        if (en.isIntersecting && !seen[id] && root.classList.contains('unlocked')) {
          seen[id] = 1; track('PlaybookChapter', { chapter: id });
        }
      });
    }, { threshold: 0.35 });
    for (var i = 1; i <= 8; i++) { var el = document.getElementById('ch' + i); if (el) io.observe(el); }
  }
})();
