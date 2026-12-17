/* Free Deck Builder Appointment Playbook: email-only form on /playbook/ (2026-12-17).
   Posts {email, source, page, utm_*} to a dedicated GHL inbound webhook, then shows the download.
   The download is never gated on the POST: the success state shows immediately either way. */

// TODO(Spencer): create a dedicated GHL inbound-webhook workflow for the playbook (tag it, e.g. "playbook-download")
// and paste its URL here. Do NOT reuse the site survey webhook. While this is empty, no data is sent anywhere.
var PLAYBOOK_WEBHOOK_URL = '';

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
    // Honeypot: bots fill every field. Pretend it worked, send nothing.
    if (form.website && form.website.value) { showSuccess(); return; }
    if (!EMAIL_RE.test(email)) { err.style.display = 'block'; form.email.focus(); return; }
    err.style.display = 'none';

    var payload = { email: email, source: 'playbook', page: location.pathname };
    var u = utms(); for (var k in u) payload[k] = u[k];

    if (PLAYBOOK_WEBHOOK_URL) {
      try {
        fetch(PLAYBOOK_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          keepalive: true
        }).catch(function () {});
      } catch (x) {}
    }
    try { if (typeof window.fbq === 'function') fbq('track', 'Lead', { content_name: 'playbook' }); } catch (x) {}
    try { if (window.mjcJourney) mjcJourney.track('cta_click', { label: 'playbook-download ' + location.pathname }); } catch (x) {}
    showSuccess();
  });
})();
