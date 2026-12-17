/* Free Job Calls Playbook: email-only form on /playbook/ (2026-12-17).
   Posts {email, source, page, utm_*} to a dedicated GHL inbound webhook, then shows the download.
   The download is never gated on the POST: the success state shows immediately either way. */

// GHL workflow "01.5 Lead | Playbook Opt-In" (MJC location), its own Inbound Webhook trigger. Never reuse the survey webhook.
var PLAYBOOK_WEBHOOK_URL = 'https://services.leadconnectorhq.com/hooks/X6hS5G8dcD7NqDBOVDNP/webhook-trigger/7fc86d04-9e34-4e59-876b-0f76da40b571';

(function () {
  var form = document.getElementById('pbForm');
  if (!form) return;
  var success = document.getElementById('pbSuccess');
  var err = document.getElementById('pbErr');
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function utms() {
    var out = {}, q;
    try { q = new URLSearchParams(location.search); } catch (x) { return out; }
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'gclid'].forEach(function (k) {
      var v = q.get(k); if (v) out[k] = v;
    });
    return out;
  }

  function showSuccess() {
    form.style.display = 'none';
    success.classList.add('show');
    var dl = document.getElementById('pbDownload');
    if (dl) dl.focus();
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var email = (form.email.value || '').trim();
    var firstName = (form.first_name ? form.first_name.value : '').trim();
    // Honeypot: bots fill every field. Pretend it worked, send nothing.
    if (form.website && form.website.value) { showSuccess(); return; }
    if (!firstName) { err.style.display = 'block'; form.first_name.focus(); return; }
    if (!EMAIL_RE.test(email)) { err.style.display = 'block'; form.email.focus(); return; }
    err.style.display = 'none';

    var payload = { first_name: firstName, email: email, source: 'playbook', page: location.pathname };
    var u = utms(); for (var k in u) payload[k] = u[k];

    if (PLAYBOOK_WEBHOOK_URL) {
      try {
        // GHL only parses urlencoded from a browser (JSON under no-cors is downgraded to text/plain and dropped).
        fetch(PLAYBOOK_WEBHOOK_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
          body: new URLSearchParams(payload).toString(),
          keepalive: true
        }).catch(function () {});
      } catch (x) {}
    }
    try { if (typeof window.fbq === 'function') fbq('trackCustom', 'PlaybookDownload', { content_name: 'job-calls-playbook' }); } catch (x) {}
    try { if (window.mjcJourney) mjcJourney.track('cta_click', { label: 'playbook-download ' + location.pathname }); } catch (x) {}
    try { localStorage.setItem('mjc_pb_unlocked', '1'); } catch (x) {}  // opens /playbook/read/ on this device
    showSuccess();
  });
})();
