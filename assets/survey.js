/* MoreJobCalls site-wide strategy-call survey (2026-12-16).
   One survey for every "Get More Job Calls" / "Book a strategy call" button on morejobcalls.com.
   Any link to the apply.morejobcalls.com root opens this modal instead of the deck-builder apply funnel,
   so a roofer clicking from a blog gets the trade picker, not a decking funnel.
   Since 2026-12-17 this file is the ONLY copy: the homepage loads it too (its inline survey was removed). Homepage events keep their old 'homepage survey' labels. */
(function () {
  if (window.__mjcSurvey) return; window.__mjcSurvey = true;
  var SV_CSS = "#surveyModal { display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:9999;background:rgba(0,0,0,.78);overflow-y:auto;padding:32px 16px; }\n.sv-card { position:relative;max-width:600px;margin:0 auto;background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 32px 80px rgba(0,0,0,.45); }\n.sv-close { position:absolute;top:14px;right:16px;z-index:20;background:rgba(255,255,255,.12);border:none;cursor:pointer;color:rgba(255,255,255,.8);width:34px;height:34px;border-radius:50%;font-size:18px;display:flex;align-items:center;justify-content:center;transition:background .15s; }\n.sv-close:hover { background:rgba(255,255,255,.22); }\n.sv-header { padding:26px 28px 20px;background:linear-gradient(135deg,#1e1e1e 0%,#2D2D2D 100%); }\n.sv-tag { font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#c7963f;margin-bottom:6px; }\n.sv-header h3 { font-family:'Inter',sans-serif;font-size:1.25rem;font-weight:800;line-height:1.25;color:#fff;margin:0; }\n.sv-progress-track { height:3px;background:#e8e3db; }\n.sv-progress-fill { height:3px;background:#c7963f;transition:width .4s cubic-bezier(.4,0,.2,1); }\n.sv-body { padding:28px 28px 24px; }\n.sv-step { display:none; }\n.sv-step.sv-active { display:block; }\n.sv-step-label { font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#ab8032;margin-bottom:8px; }\n.sv-q { font-family:'Inter',sans-serif;font-size:1.25rem;font-weight:800;color:#1a1a1a;line-height:1.3;margin-bottom:6px; }\n.sv-sub { font-size:13px;color:#6B7280;margin-bottom:18px;line-height:1.5; }\n.sv-tiles { display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:9px;margin-bottom:22px; }\n.sv-tile { border:2px solid #E8E3DB;border-radius:12px;padding:14px 8px 12px;text-align:center;cursor:pointer;transition:border-color .15s,background .15s,transform .1s;background:#fff;user-select:none; }\n.sv-tile:hover { border-color:#c7963f;background:#faf6ee;transform:translateY(-1px); }\n.sv-tile.sv-sel { border-color:#c7963f;background:#f5efe2;box-shadow:0 0 0 3px rgba(199,150,63,.15); }\n.sv-tile-icon { font-size:26px;display:block;margin-bottom:5px; }\n.sv-tile-lbl { font-size:12px;font-weight:700;color:#1a1a1a;line-height:1.2; }\n.sv-opts { display:flex;flex-direction:column;gap:9px;margin-bottom:22px; }\n.sv-opt { border:2px solid #E8E3DB;border-radius:11px;padding:14px 16px;cursor:pointer;transition:border-color .15s,background .15s;background:#fff;display:flex;align-items:center;gap:13px;user-select:none; }\n.sv-opt:hover { border-color:#c7963f;background:#faf6ee; }\n.sv-opt.sv-sel { border-color:#c7963f;background:#f5efe2;box-shadow:0 0 0 3px rgba(199,150,63,.12); }\n.sv-radio { width:20px;height:20px;border-radius:50%;border:2px solid #D1D5DB;flex-shrink:0;position:relative;transition:border-color .15s; }\n.sv-opt.sv-sel .sv-radio { border-color:#c7963f;background:#c7963f; }\n.sv-opt.sv-sel .sv-radio::after { content:'';position:absolute;inset:4px;background:#1a1a1a;border-radius:50%; }\n.sv-opt-text { font-size:14px;font-weight:700;color:#1a1a1a; }\n.sv-opt-hint { font-size:12px;color:#9CA3AF;margin-top:1px; }\n.sv-fields { display:flex;flex-direction:column;gap:13px;margin-bottom:22px; }\n.sv-row { display:grid;grid-template-columns:1fr 1fr;gap:13px; }\n@media(max-width:480px){.sv-row { grid-template-columns:1fr; }}\n.sv-field label { display:block;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#6B7280;margin-bottom:5px; }\n.sv-field input { width:100%;border:2px solid #E8E3DB;border-radius:9px;padding:12px 13px;font-size:14px;font-family:'Inter',sans-serif;color:#1a1a1a;outline:none;transition:border-color .15s;box-sizing:border-box; }\n.sv-field input:focus { border-color:#c7963f; }\n.sv-field input::placeholder { color:#C4C4C4; }\n.sv-nav { display:flex;align-items:center;justify-content:space-between;padding-top:4px; }\n.sv-back { background:none;border:none;color:#9CA3AF;font-size:13px;font-weight:600;cursor:pointer;padding:8px 0;font-family:'Inter',sans-serif;transition:color .15s; }\n.sv-back:hover { color:#4B5563; }\n.sv-next { background:#c7963f;color:#1a1a1a;border:none;border-radius:9px;padding:13px 28px;font-family:'Inter',sans-serif;font-size:14px;font-weight:800;cursor:pointer;transition:background .15s,transform .1s,box-shadow .15s;box-shadow:0 4px 18px rgba(199,150,63,.4); }\n.sv-next:hover:not(:disabled) { background:#ab8032;transform:translateY(-1px);box-shadow:0 6px 22px rgba(199,150,63,.5); }\n.sv-next:disabled { opacity:.35;cursor:not-allowed;transform:none;box-shadow:none; }\n.sv-confirm { text-align:center;padding:16px 0 8px; }\n.sv-confirm-check { width:64px;height:64px;background:#c7963f;border-radius:50%;margin:0 auto 18px;display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:900;color:#1a1a1a; }\n.sv-confirm h3 { font-family:'Inter',sans-serif;font-size:1.4rem;font-weight:800;color:#1a1a1a;margin-bottom:10px; }\n.sv-confirm p { font-size:14px;color:#6B7280;line-height:1.7;max-width:360px;margin:0 auto 10px; }\n.sv-cal-state { text-align:center;font-size:14px;color:#6B7280;padding:18px 0 8px;line-height:1.6; }\n.sv-cal-state a { color:#ab8032;font-weight:700; }\n.sv-days { display:flex;gap:8px;overflow-x:auto;padding:4px 2px 10px;margin:8px -2px 6px;-webkit-overflow-scrolling:touch; }\n.sv-day { flex:1 0 auto;min-width:84px;border:2px solid #E8E3DB;border-radius:11px;background:#fff;padding:9px 10px;text-align:center;cursor:pointer;font-family:'Inter',sans-serif;transition:border-color .15s,background .15s; }\n.sv-day span { display:block; }\n.sv-day-dow { font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#6B7280; }\n.sv-day-date { font-size:15px;font-weight:800;color:#1a1a1a; }\n.sv-day.sv-sel { border-color:#1a1a1a;background:#1a1a1a; }\n.sv-day.sv-sel span { color:#fff; }\n.sv-slots { display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:6px; }\n@media(max-width:400px){.sv-slots { grid-template-columns:repeat(2,1fr); }}\n.sv-slot { border:2px solid #E8E3DB;border-radius:10px;background:#fff;padding:12px 6px;font-family:'Inter',sans-serif;font-size:14px;font-weight:700;color:#1a1a1a;cursor:pointer;transition:border-color .15s,background .15s; }\n.sv-slot:hover { border-color:#c7963f;background:#faf6ee; }\n.sv-slot.sv-sel { border-color:#c7963f;background:#c7963f; }\n.sv-book { border-top:1px solid #E8E3DB;margin-top:16px;padding-top:16px;text-align:center; }\n.sv-book-when { font-size:14px;color:#6B7280;margin-bottom:12px; }\n.sv-book-when strong { color:#1a1a1a; }\n.sv-book-err { font-size:13px;font-weight:700;color:#B91C1C;margin-bottom:10px; }\n.sv-book-btn { width:100%; }\n.sv-hsub { font-size:13px;color:#cfcac0;margin:8px 0 0;line-height:1.5; }\n.sv-chip-q { font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#6B7280;margin:4px 0 8px; }\n.sv-chips { display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px; }\n.sv-chip { border:2px solid #E8E3DB;background:#fff;border-radius:999px;padding:8px 14px;font-family:'Inter',sans-serif;font-size:13px;font-weight:700;color:#1a1a1a;cursor:pointer;transition:border-color .15s,background .15s;user-select:none; }\n.sv-chip:hover { border-color:#c7963f;background:#faf6ee; }\n.sv-chip.sv-sel { border-color:#c7963f;background:#f5efe2;box-shadow:0 0 0 3px rgba(199,150,63,.15); }\n.sv-wide { width:100%;margin-top:4px; }\n.sv-fine { font-size:12px;color:#9CA3AF;text-align:center;margin-top:10px; }\n\n.sv-pick { text-align:left;padding-top:0; }\n.sv-pick h3 { margin-top:2px; }\n";
  var SV_HTML = "<div id=\"surveyModal\">\n  <div class=\"sv-card\">\n    <button class=\"sv-close\" onclick=\"closeSurveyModal()\">&#x2715;</button>\n\n    <div class=\"sv-header\">\n      <p class=\"sv-tag\">45 minutes &middot; Google Meet</p>\n      <h3>Book Your More Job Calls Strategy Session</h3>\n      <p class=\"sv-hsub\">We look at your market, your numbers, and what we'd run. You leave with the plan either way.</p>\n    </div>\n\n    <div class=\"sv-progress-track\">\n      <div class=\"sv-progress-fill\" id=\"svProgress\" style=\"width:35%\"></div>\n    </div>\n\n    <div class=\"sv-body\">\n\n      <!-- SCREEN 1 (2026-12-17): contact + trade + revenue on one screen, then the calendar. -->\n      <div class=\"sv-step sv-active\" id=\"sv1\">\n        <p class=\"sv-step-label\">Step 1 of 2</p>\n        <div class=\"sv-fields\">\n          <div class=\"sv-field\"><label for=\"svName\">Name</label><input type=\"text\" id=\"svName\" autocomplete=\"name\" placeholder=\"John Smith\" oninput=\"svCheck4()\" onkeydown=\"if(event.key==='Enter'&&!document.getElementById('svN1').disabled)svSubmit()\"></div>\n          <div class=\"sv-field\"><label for=\"svPhone\">Phone</label><input type=\"tel\" id=\"svPhone\" autocomplete=\"tel\" placeholder=\"(555) 123-4567\" oninput=\"svCheck4()\" onkeydown=\"if(event.key==='Enter'&&!document.getElementById('svN1').disabled)svSubmit()\"></div>\n          <div class=\"sv-field\"><label for=\"svEmail\">Email</label><input type=\"email\" id=\"svEmail\" autocomplete=\"email\" placeholder=\"john@business.com\" oninput=\"svCheck4()\" onkeydown=\"if(event.key==='Enter'&&!document.getElementById('svN1').disabled)svSubmit()\"></div>\n          <input type=\"hidden\" id=\"svFirst\"><input type=\"hidden\" id=\"svLast\"><input type=\"hidden\" id=\"svBiz\"><input type=\"hidden\" id=\"svCity\">\n        </div>\n        <p class=\"sv-chip-q\">What do you build or install?</p>\n        <div class=\"sv-chips\" id=\"svTrades\"></div>\n        <p class=\"sv-chip-q\">Roughly where's the business at, yearly?</p>\n        <div class=\"sv-chips\" id=\"svRevenue\"></div>\n        <button class=\"sv-next sv-wide\" id=\"svN1\" onclick=\"svSubmit()\" disabled>See Open Times &rarr;</button>\n        <p class=\"sv-fine\">One quick screen, then pick your time. No shared leads, ever.</p>\n      </div>\n\n      <!-- DONE \u2014 native slot picker. Replaced the GHL booking-widget iframe on 2026-09-08:\n           the widget renders NO time slots below ~1024px of width (every phone + this 600px modal),\n           so nobody could book. Slots/bookings now go through the mjc-self-book Worker, same as\n           apply.morejobcalls.com/book/. -->\n      <div class=\"sv-step\" id=\"svDone\">\n        <div class=\"sv-confirm sv-pick\">\n          <p class=\"sv-step-label\">Step 2 of 2</p>\n          <h3>Pick a time for your strategy session</h3>\n          <p>Your session isn't booked until you choose a time below. 45 minutes on Google Meet &middot; times shown in <span id=\"svTz\">your time zone</span>.</p>\n        </div>\n        <div id=\"svCalLoading\" class=\"sv-cal-state\">Loading open times&hellip;</div>\n        <div id=\"svCalLive\" style=\"display:none;\">\n          <div class=\"sv-days\" id=\"svDays\"></div>\n          <div class=\"sv-slots\" id=\"svSlots\"></div>\n          <div class=\"sv-book\" id=\"svBookBox\" style=\"display:none;\">\n            <p class=\"sv-book-when\">Locking in <strong id=\"svWhen\"></strong></p>\n            <p class=\"sv-book-err\" id=\"svBookErr\" style=\"display:none;\"></p>\n            <button type=\"button\" class=\"sv-next sv-book-btn\" id=\"svBookBtn\" onclick=\"svBook()\">Lock In My Call &rarr;</button>\n          </div>\n        </div>\n        <div id=\"svCalEmpty\" class=\"sv-cal-state\" style=\"display:none;\">\n          <p><strong>The next few days are spoken for.</strong></p>\n          <p>Text us at <a href=\"sms:+15012632597\">(501) 263-2597</a> and we'll find you a time.</p>\n        </div>\n        <div id=\"svCalError\" class=\"sv-cal-state\" style=\"display:none;\">\n          <p><strong>Couldn't load the calendar.</strong></p>\n          <p><a href=\"#\" onclick=\"svLoadSlots(event, true)\">Try again</a> or text us at <a href=\"sms:+15012632597\">(501) 263-2597</a>.</p>\n        </div>\n      </div>\n\n    </div>\n  </div>\n</div>";
  function svInject() {
    if (document.getElementById('surveyModal')) return;
    var st = document.createElement('style'); st.textContent = SV_CSS; document.head.appendChild(st);
    var w = document.createElement('div'); w.innerHTML = SV_HTML; document.body.appendChild(w.firstElementChild);
  }
  window.__svInject = svInject;
})();
(function(){
  // US phone mask (2026-12-17): digits only, drops a leading 1/+1 (and any 0) as typed, max 10 digits, shows (555) 123-4567 as they type.
  // NANP area codes start 2-9, so validate with /^[2-9]\d{9}$/ on the digits. See memory feedback_phone_input_strip_country_code.
  if (window.__mjcPhoneMask) return; window.__mjcPhoneMask = true;
  window.mjcPhoneDigits = function (v) { return String(v || '').replace(/\D/g, '').replace(/^[01]+/, '').slice(0, 10); }; // area codes never start with 0/1, so a typed or autofilled +1 drops before the cap
  window.mjcPhoneValid = function (v) { return /^[2-9]\d{9}$/.test(mjcPhoneDigits(v)); };
  function fmt(d) { return d.length < 4 ? (d.length ? '(' + d : '') : d.length < 7 ? '(' + d.slice(0,3) + ') ' + d.slice(3) : '(' + d.slice(0,3) + ') ' + d.slice(3,6) + '-' + d.slice(6); }
  document.addEventListener('input', function (e) {
    var el = e.target;
    if (!el || el.type !== 'tel' || el.hasAttribute('data-no-mask')) return;
    if (e.inputType === 'deleteContentBackward' && /[^\d]$/.test(el.value)) return; // let backspace pass over ) and -
    var d = mjcPhoneDigits(el.value), out = fmt(d);
    if (el.value !== out) el.value = out;
    el.removeAttribute('maxlength'); el.setAttribute('inputmode', 'tel');
    el.setCustomValidity(d.length === 10 && !/^[2-9]/.test(d) ? 'US area codes start with 2-9.' : '');
  }, true);
  document.addEventListener('blur', function (e) {
    var el = e.target;
    if (!el || el.type !== 'tel' || el.hasAttribute('data-no-mask') || !el.value) return;
    var d = mjcPhoneDigits(el.value);
    el.setCustomValidity(/^[2-9]\d{9}$/.test(d) ? '' : 'Enter a 10-digit US phone number.');
    el.style.borderColor = /^[2-9]\d{9}$/.test(d) ? '' : '#c0392b';
  }, true);
  document.addEventListener('focus', function (e) { var el = e.target; if (el && el.type === 'tel') el.style.borderColor = ''; }, true);
})();

// ── CONFIG ──────────────────────────────────────────
// Paste your GHL workflow webhook URL here:
var SV_WEBHOOK = 'https://services.leadconnectorhq.com/hooks/X6hS5G8dcD7NqDBOVDNP/webhook-trigger/yDfTjpnjPzYYMYjU9msp';
// Partial-lead capture (2026-12-17). The on-page lead cards collect name/email/phone, but nothing reached GHL until
// the whole survey was finished, so anyone who quit at trade/size/revenue was lost. This posts the contact the moment
// we have it to GHL "01.4 Lead | Partial Lead (form abandon)", the same dedicated webhook the apply LPs use, so the
// main "01.3 New Lead – Website" workflow and Meta Lead events still fire only on a full submit.
var SV_PARTIAL_WEBHOOK = 'https://services.leadconnectorhq.com/hooks/X6hS5G8dcD7NqDBOVDNP/webhook-trigger/oq0gjQIEarFwi6mXrGmK';
var svPartialSent = false, svSubmitted = false;
function svFirePartial(step) {
  try {
    if (svPartialSent || svSubmitted || /[?&](qa|jtest)=1/.test(location.search)) return;
    var g = function (id) { var el = document.getElementById(id); return el ? (el.value || '').trim() : ''; };
    var email = g('svEmail'), digits = mjcPhoneDigits(g('svPhone')), phone = mjcPhoneValid(digits) ? '+1' + digits : '';
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) && !phone) return;
    svPartialSent = true;
    var q = new URLSearchParams(location.search);
    var body = {
      lead_stage: 'partial', partial_step: step || 'contact-info',
      first_name: g('svFirst'), last_name: g('svLast'), full_name: (g('svFirst') + ' ' + g('svLast')).trim(),
      email: email, phone: phone, business_name: g('svBiz'), market: window.svMarket || g('svCity'), postal_code: window.svZip || '',
      trade: sv.trade, business_size: sv.size, annual_revenue: sv.revenue,
      source: 'morejobcalls.com', page_url: location.href, submitted_at: new Date().toISOString(),
      timezone: (Intl.DateTimeFormat().resolvedOptions().timeZone || ''),
      utm_source: q.get('utm_source') || '', utm_medium: q.get('utm_medium') || '', utm_campaign: q.get('utm_campaign') || '',
      utm_content: q.get('utm_content') || '', utm_term: q.get('utm_term') || '', fbclid: q.get('fbclid') || ''
    };
    try { if (window.mjcJourney) Object.assign(body, mjcJourney.leadFields()); } catch (e) {}
    fetch(SV_PARTIAL_WEBHOOK, { method: 'POST', headers: { 'Content-Type': 'application/json' }, keepalive: true, body: JSON.stringify(body) }).catch(function(){});
  } catch (e) {}
}
// Anyone who typed contact details into the survey itself and then leaves: send what we have.
window.addEventListener('pagehide', function () { svFirePartial('left-page'); });

// ── DATA ────────────────────────────────────────────
var sv = { trade:'', size:'', revenue:'', challenge:'', timing:'' };

var TRADES = [
  {icon:'🏗️',lbl:'Decking'},
  {icon:'☂️',lbl:'Patio Covers'},
  {icon:'🪵',lbl:'Siding'},
  {icon:'🏠',lbl:'Roofing'},
  {icon:'🪟',lbl:'Windows'},
  {icon:'🌿',lbl:'Landscaping'},
  {icon:'🏊',lbl:'Pools'},
  {icon:'🚧',lbl:'Fencing'},
  {icon:'🌤️',lbl:'Louvered Pergolas'},
  {icon:'🌳',lbl:'Other'}, // 2026-12-17: was 'Other Outdoor Living'; GHL Trade (MJC) radio now has an 'Other' option
];
var SIZES = [
  {val:'Solo operator',hint:'Just me running the show'},
  {val:'Small crew (2–5)',hint:'A tight team, growing steadily'},
  {val:'Growing company (6–15)',hint:'Multiple crews, more complexity'},
  {val:'Established (15+)',hint:'Big operation, need consistent volume'},
];
var REVENUES = [
  {val:'Under $500K/year',send:'under_500k',hint:''},
  {val:'$500K – $1M/year',send:'500k_1m',hint:''},
  {val:'$1M – $3M/year',send:'1m_3m',hint:''},
  {val:'$3M+/year',send:'3m_plus',hint:''},
];
var CHALLENGES = [
  {val:'Not enough leads coming in',hint:''},
  {val:'Leads don\'t convert to booked jobs',hint:''},
  {val:'Slow seasons kill my cash flow',hint:''},
  {val:'Can\'t compete with bigger companies',hint:''},
];
var TIMINGS = [
  {val:'ASAP — ready to start now',send:'asap',hint:''},
  {val:'2–4 weeks from now',send:'2_4_weeks',hint:''},
  {val:'1–3 months out',send:'later',hint:''},
  {val:'Just researching',send:'researching',hint:''},
];

// ── RENDER ───────────────────────────────────────────
// 2026-12-17: one screen. Trade + revenue are text chips; values sent to GHL are unchanged.
function svRender() {
  svRenderChips('svTrades', TRADES.map(function(t){ return { lbl: t.lbl, send: t.lbl }; }), 'trade');
  svRenderChips('svRevenue', REVENUES.map(function(r){ return { lbl: r.val.replace('/year',''), send: r.send }; }), 'revenue');
}
function svRenderChips(id, items, key) {
  var box = document.getElementById(id); if (!box) return;
  box.innerHTML = items.map(function(o) {
    var on = sv[key] === o.send ? ' sv-sel' : '';
    return '<button type="button" class="sv-chip' + on + '" onclick="svPickChip(this,\'' + key + '\',\'' + o.send.replace(/'/g,"\\'") + '\')">' + o.lbl + '</button>';
  }).join('');
}

// ── SELECTION ────────────────────────────────────────
function svPickChip(el, key, val) {
  el.parentNode.querySelectorAll('.sv-chip').forEach(function(c){ c.classList.remove('sv-sel'); });
  el.classList.add('sv-sel');
  sv[key] = val;
  svCheck4();
}

function svCheck4() {
  // 2026-12-17: name + phone + email, then trade + revenue chips (revenue drives the calendar split). One visible Name field; the hidden first/last fields feed the payload.
  var el = function (id) { return document.getElementById(id); };
  var nm = el('svName');
  if (nm && !nm.value.trim() && el('svFirst').value.trim()) nm.value = (el('svFirst').value + ' ' + el('svLast').value).trim();
  if (nm) { var parts = nm.value.trim().split(/\s+/); el('svFirst').value = parts.shift() || ''; el('svLast').value = parts.join(' '); }
  var g = function (id) { return (el(id).value || '').trim(); };
  var contact = g('svFirst') && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(g('svEmail')) && mjcPhoneValid(g('svPhone'));
  // Save the contact the moment name + phone + email are valid, before the trade/revenue taps (fires once).
  if (contact && document.getElementById('surveyModal') && getComputedStyle(document.getElementById('surveyModal')).display !== 'none') svFirePartial('contact-complete');
  el('svN1').disabled = !(contact && sv.trade && sv.revenue);
}

// ── NAVIGATION ───────────────────────────────────────
var SV_STEPS = ['sv1','svDone'];
var svCurrent = 1;

function svShowStep(n) {
  try { if (window.mjcJourney && n > 1) mjcJourney.track('survey_step', { label: (location.pathname === '/' ? 'homepage step ' + n : 'site survey step ' + n + ' ' + location.pathname) }); } catch (e) {}
  SV_STEPS.forEach(function(id){ document.getElementById(id).classList.remove('sv-active'); });
  var id = (n === 'Done') ? 'svDone' : 'sv'+n;
  document.getElementById(id).classList.add('sv-active');
  svCurrent = n;
  try { if (typeof clarity === 'function') clarity('set', 'survey_step', String(n)); } catch (e) {}
  var pct = n === 'Done' ? 70 : 35;
  document.getElementById('svProgress').style.width = pct + '%';
  document.querySelector('.sv-card').scrollTop = 0;
}

function svNext(n) { svShowStep(n + 1); }
function svBack(n) { svShowStep(n - 1); }

// ── SUBMIT ───────────────────────────────────────────
function svEventId() {
  try { if (window.crypto && crypto.randomUUID) return crypto.randomUUID(); } catch (e) {}
  return 'mjc-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
}
function svSubmit() {
  svSubmitted = true;
  var payload = {
    trade:          sv.trade,
    business_size:  sv.size,
    annual_revenue: sv.revenue,
    main_challenge: sv.challenge,
    timing:         sv.timing,
    first_name:     document.getElementById('svFirst').value.trim(),
    last_name:      document.getElementById('svLast').value.trim(),
    phone:          '+1' + mjcPhoneDigits(document.getElementById('svPhone').value),
    email:          document.getElementById('svEmail').value.trim(),
    business_name:  document.getElementById('svBiz').value.trim(),
    market:         window.svMarket || document.getElementById('svCity').value.trim(),
    postal_code:    window.svZip || '',
    source:         'morejobcalls.com',
    submitted_at:   new Date().toISOString(),
    event_id:       svEventId(),
    page_url:       location.href
  };
  payload.ab_variants = JSON.stringify(window.MJC_AB || {}); // A/B arms seen (assets/ab.js)
  // Journey Ledger (2026-09-14): first/last touch + visitor id ride along; submit event keyed by event_id.
  try { if (window.mjcJourney) { Object.assign(payload, mjcJourney.leadFields()); mjcJourney.track('submit', { lead_ref: payload.event_id, label: (location.pathname === '/' ? 'homepage survey' : 'site survey ' + location.pathname), value: payload.annual_revenue || '' }); } } catch (e) {}

  // Meta gate (Spencer 2026-09-30): the BROWSER Lead only fires after a proven click on one of our Meta ads in the
  // 7 days before applying (journey.js keeps that as the mjc_mad cookie; URL fallback if journey.js didn't load).
  // The SERVER Lead below goes for every lead, with email/phone, so Meta can credit a cross-device ad click
  // (phone click → desktop signup) — Spencer's call the same evening. Meta credits an ad only if that person
  // really clicked or engaged-viewed one; organic leads never become ad results. meta_ad rides along either way.
  var svMetaAd = (function () {
    try { if (window.mjcJourney && mjcJourney.metaAdClick) return mjcJourney.metaAdClick(); } catch (e) {}
    var q = new URLSearchParams(location.search), med = (q.get('utm_medium') || '').toLowerCase(), src = (q.get('utm_source') || '').toLowerCase();
    return /paid/.test(med) && (/^(fb|ig|facebook|instagram|meta)$/.test(src) || !!q.get('fbclid'));
  })();
  payload.meta_ad = svMetaAd ? 'yes' : 'no';

  // Meta Lead (seasoned pixel), same event_id the webhook receives so any future CAPI send dedupes.
  try { if (svMetaAd && typeof fbq === 'function') fbq('trackSingle', '839107878270720', 'Lead', { content_name: 'Website Strategy Call Survey', value: 0, currency: 'USD' }, { eventID: payload.event_id }); } catch (e) {}
  // Server-side twin of that Lead (2026-09-28): same event_id so Meta dedupes, plus the lead's email/phone/name
  // (hashed by the relay) so Meta can tie a desktop homepage signup to the ad click on their phone.
  // Without this, cross-device ad leads (David Logan, 9/28) land here with no ad credit in Meta.
  try {
    if (!/[?&](qa|jtest)=1/.test(location.search)) {
      var ck = function(n){ var m = document.cookie.match(new RegExp('(?:^|;\\s*)' + n + '=([^;]+)')); return m ? m[1] : ''; };
      fetch('https://meta-capi-relay.spencer-80c.workers.dev/', { method: 'POST', mode: 'no-cors', keepalive: true,
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify({ event_name: 'Lead', event_id: payload.event_id, event_time_unix: Math.floor(Date.now() / 1000),
          page_url: location.href, email: payload.email, phone: payload.phone, first_name: payload.first_name, last_name: payload.last_name,
          fbp: ck('_fbp'), fbc: ck('_fbc'), client_user_agent: navigator.userAgent || '',
          icp: (sv.revenue === 'under_500k') ? 'no' : 'yes', meta_ad: payload.meta_ad }) }).catch(function(){});
    }
  } catch (e) {}
  try { if (typeof clarity === 'function') { clarity('set', 'survey_submitted', 'yes'); clarity('event', 'survey_submit'); } } catch (e) {}

  if (SV_WEBHOOK) {
    fetch(SV_WEBHOOK, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).catch(function(){});
  }

  // ICP split mirrors the paid funnel (apply.morejobcalls.com): revenue >= $500K books
  // the ICP calendar, under $500K books the non-ICP calendar. The Worker maps icp -> calendar.
  svLead = {
    icp: (sv.revenue === 'under_500k') ? 'no' : 'yes',
    firstName: payload.first_name, lastName: payload.last_name,
    email: payload.email, phone: payload.phone
  };
  svShowStep('Done');
  svLoadSlots();
}

// ── NATIVE SLOT PICKER (2026-09-08) ──────────────────
// Replaces the GHL booking-widget iframe. The widget renders NO time slots when it
// has less than ~1024px of width, which killed booking for every phone visitor and
// for this 600px modal on desktop. Slots + bookings go through the mjc-self-book
// Cloudflare Worker (same backend as apply.morejobcalls.com/book/).
var SV_BOOK_WORKER = 'https://mjc-self-book.spencer-80c.workers.dev';
var svLead = null, svDays = {}, svDay = null, svSlot = null;
var svTz = 'America/Chicago';
try { svTz = Intl.DateTimeFormat().resolvedOptions().timeZone || svTz; } catch (e) {}

function svCalState(id) {
  ['svCalLoading','svCalLive','svCalEmpty','svCalError'].forEach(function(x){
    document.getElementById(x).style.display = (x === id) ? '' : 'none';
  });
}
function svTimeLabel(iso) { return new Date(iso).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit',timeZone:svTz}); }
function svWhenLabel(iso) { return new Date(iso).toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',timeZone:svTz}) + ' at ' + svTimeLabel(iso); }

// GHL's free-slots call for the ICP calendar is slow (5-25s: it returns ~16k
// one-second slots until slotInterval is fixed in GHL), so start both calendar
// fetches the moment the modal opens. By step 4 the answer is usually already here.
var svSlotCache = {};
function svFetchSlots(icp, force) {
  if (force || !svSlotCache[icp]) {
    svSlotCache[icp] = fetch(SV_BOOK_WORKER + '/slots?icp=' + encodeURIComponent(icp) + '&tz=' + encodeURIComponent(svTz))
      .then(function(r){ if (!r.ok) throw new Error(r.status); return r.json(); })
      .catch(function(err){ delete svSlotCache[icp]; throw err; });
  }
  return svSlotCache[icp];
}
function svPrefetchSlots() {
  ['yes','no'].forEach(function(icp){ svFetchSlots(icp).catch(function(){}); });
}
function svLoadSlots(e, force) {
  if (e) e.preventDefault();
  document.getElementById('svTz').textContent = svTz.replace(/_/g,' ');
  svCalState('svCalLoading');
  var loadingEl = document.getElementById('svCalLoading');
  loadingEl.textContent = 'Loading open times\u2026';
  var slowTimer = setTimeout(function(){ loadingEl.textContent = 'Still pulling up the calendar\u2026 hang tight, this can take a few seconds.'; }, 4000);
  svFetchSlots(svLead.icp, force)
    .then(function(data){
      clearTimeout(slowTimer);
      svDays = {};
      Object.keys(data.days || {}).forEach(function(d){
        // The ICP calendar returns one slot per SECOND (slotInterval 0) — keep clean 15-min marks only.
        var slots = ((data.days[d]||{}).slots || []).filter(function(iso){ return /T\d\d:(00|15|30|45):00/.test(iso); });
        if (slots.length) svDays[d] = slots;
      });
      var keys = Object.keys(svDays).sort();
      if (!keys.length) { svCalState('svCalEmpty'); return; }
      if (!svDay || !svDays[svDay]) svDay = keys[0];
      if (svSlot && svDays[svDay].indexOf(svSlot) === -1) svSlot = null;
      svRenderDays(); svRenderSlots(); svCalState('svCalLive');
    })
    .catch(function(){ clearTimeout(slowTimer); svCalState('svCalError'); });
}
function svRenderDays() {
  var row = document.getElementById('svDays'); row.innerHTML = '';
  Object.keys(svDays).sort().forEach(function(d){
    var dt = new Date(d + 'T12:00:00Z');
    var b = document.createElement('button'); b.type = 'button';
    b.className = 'sv-day' + (d === svDay ? ' sv-sel' : '');
    b.innerHTML = '<span class="sv-day-dow">' + dt.toLocaleDateString('en-US',{weekday:'short',timeZone:'UTC'}) + '</span>'
                + '<span class="sv-day-date">' + dt.toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'}) + '</span>';
    b.onclick = function(){ svDay = d; svSlot = null; svRenderDays(); svRenderSlots(); };
    row.appendChild(b);
  });
}
function svRenderSlots() {
  var grid = document.getElementById('svSlots'); grid.innerHTML = '';
  (svDays[svDay] || []).forEach(function(iso){
    var b = document.createElement('button'); b.type = 'button';
    b.className = 'sv-slot' + (iso === svSlot ? ' sv-sel' : '');
    b.textContent = svTimeLabel(iso);
    b.onclick = function(){ svSlot = iso; svRenderSlots(); svShowBook(); };
    grid.appendChild(b);
  });
  if (!svSlot) document.getElementById('svBookBox').style.display = 'none';
}
function svShowBook() {
  document.getElementById('svWhen').textContent = svWhenLabel(svSlot);
  document.getElementById('svBookErr').style.display = 'none';
  var box = document.getElementById('svBookBox'); box.style.display = '';
  box.scrollIntoView({behavior:'smooth',block:'nearest'});
}
function svBookErr(msg) { var el = document.getElementById('svBookErr'); el.textContent = msg; el.style.display = ''; }
function svBook() {
  if (!svSlot || !svLead) return;
  var btn = document.getElementById('svBookBtn');
  btn.disabled = true; btn.textContent = 'Locking It In…';
  fetch(SV_BOOK_WORKER + '/book', {
    method:'POST', headers:{'Content-Type':'application/json'},
    body: JSON.stringify({
      icp: svLead.icp, startTime: svSlot, timezone: svTz,
      firstName: svLead.firstName, lastName: svLead.lastName, email: svLead.email, phone: svLead.phone,
      source: 'morejobcalls.com', tags: ['website-survey-booked']
    })
  })
  .then(function(r){ return r.json().then(function(b){ return {status:r.status, body:b}; }); })
  .then(function(res){
    if (res.status === 200 && res.body.ok) {
      btn.textContent = 'Booked! One sec…';
      // Same confirmation pages the paid funnel uses (ICP fires the BookedCall pixel; non-ICP does not).
      var page = '/booked/'; // /booked/ = organic post-booking page (2026-12-17); paid funnel keeps /confirmation/
      location.href = 'https://apply.morejobcalls.com' + page + '?c=' + encodeURIComponent(res.body.contactId||'') + '&cal=' + encodeURIComponent(res.body.calendarId||'');
      return;
    }
    btn.disabled = false; btn.textContent = 'Lock In My Call →';
    if (res.status === 409) { svBookErr('That time was just taken. Pick another one.'); svSlot = null; svLoadSlots(null, true); }
    else { svBookErr('Something hiccuped. Try again, or text us at (501) 263-2597.'); }
  })
  .catch(function(){ btn.disabled = false; btn.textContent = 'Lock In My Call →'; svBookErr('Something hiccuped. Try again, or text us at (501) 263-2597.'); });
}

// ── MODAL ────────────────────────────────────────────
function openSurveyModal(e) {
  if (e) e.preventDefault();
  if (window.__svInject) window.__svInject();
  svRender();
  svShowStep(1);
  svPrefetchSlots();
  try { if (typeof fbq === 'function') fbq('trackCustom', 'Survey_Open'); } catch (e) {}
  try { if (window.mjcJourney) mjcJourney.track('survey_open', { label: (location.pathname === '/' ? 'homepage survey' : 'site survey ' + location.pathname) }); } catch (e) {}
  try { if (typeof clarity === 'function') clarity('event', 'survey_open'); } catch (e) {}
  document.getElementById('surveyModal').style.display = 'block';
  document.body.style.overflow = 'hidden';
}
function closeSurveyModal() {
  svFirePartial('closed-survey');
  document.getElementById('surveyModal').style.display = 'none';
  document.body.style.overflow = '';
}



// ── V2 additions ─────────────────────────────────────
// Inline lead forms: capture name/email/phone, prefill step 4, open the survey at step 1.
function svPrefillOpen(e, which) {
  if (e) e.preventDefault();
  var p = which === 'final' ? 'ff' : 'hf';
  var name = (document.getElementById(p + 'Name').value || '').trim();
  var parts = name.split(/\s+/);
  document.getElementById('svFirst').value = parts.shift() || '';
  document.getElementById('svLast').value  = parts.join(' ');
  document.getElementById('svEmail').value = (document.getElementById(p + 'Email').value || '').trim();
  document.getElementById('svPhone').value = (document.getElementById(p + 'Phone').value || '').trim();
  document.getElementById('svPhone').dispatchEvent(new Event('input', { bubbles: true }));
  openSurveyModal();
  svCheck4();
  svFirePartial(which === 'final' ? 'footer-form' : 'hero-form');
  return false;
}
(function () {
  function ready(fn) { if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }
  ready(function () {
    window.__svInject();
    var m = document.getElementById('surveyModal');
    if (m && !m.__svBound) {
      m.__svBound = true;
      m.addEventListener('click', function (e) { if (e.target === m) closeSurveyModal(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeSurveyModal(); });
    }
    // Deep link (2026-12-17): ?survey=1 or #survey opens the survey on load, e.g. CTA buttons in the playbook Google Doc.
    if (/[?&]survey=1(&|$)/.test(location.search) || location.hash === '#survey') {
      try { if (window.mjcJourney) mjcJourney.track('cta_click', { label: 'survey deep link ' + location.pathname }); } catch (x) {}
      openSurveyModal();
    }
  });
  // On-page lead cards (form[data-survey-form]): prefill step 4 with name/email/phone, open the survey at step 1.
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (!f || !f.hasAttribute || !f.hasAttribute('data-survey-form')) return;
    e.preventDefault();
    window.__svInject();
    var v = function (n) { var el = f.querySelector('[name="' + n + '"]'); return el ? (el.value || '').trim() : ''; };
    var parts = v('name').split(/\s+/);
    document.getElementById('svFirst').value = parts.shift() || '';
    document.getElementById('svLast').value = parts.join(' ');
    document.getElementById('svEmail').value = v('email');
    document.getElementById('svPhone').value = v('phone');
    document.getElementById('svPhone').dispatchEvent(new Event('input', { bubbles: true }));
    try { if (window.mjcJourney) mjcJourney.track('cta_click', { label: 'lead-card ' + location.pathname }); } catch (x) {}
    openSurveyModal();
    svCheck4();
    svFirePartial('lead-card');
  }, true);
  // Every CTA that points at the apply funnel root opens the survey instead.
  // Leaves /terms, /confirmation, /scheduled and any other apply.morejobcalls.com path alone.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var u; try { u = new URL(a.href, location.href); } catch (x) { return; }
    var isApplyRoot = u.hostname === 'apply.morejobcalls.com' && (u.pathname === '/' || u.pathname === '');
    var isSurveyHash = a.getAttribute('href') === '#survey' || a.hasAttribute('data-survey');
    if (!isApplyRoot && !isSurveyHash) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    window.__svInject();
    try { if (window.mjcJourney) mjcJourney.track('cta_click', { label: (u.searchParams.get('utm_content') || 'cta') + ' ' + location.pathname }); } catch (x) {}
    // Carry over anything the visitor already typed on this page (e.g. the playbook form's first name + email).
    try {
      var put = function (id, el) { var t = document.getElementById(id); if (t && !t.value && el && el.value) t.value = el.value.trim(); };
      put('svFirst', document.querySelector('input[name="first_name"]:not([id^="sv"])'));
      put('svEmail', document.querySelector('input[type="email"]:not([id^="sv"])'));
    } catch (x) {}
    openSurveyModal();
    svCheck4();
  }, true);
})();

// Click-to-play YouTube (2026-12-16): thumbnail first, the player loads only when someone presses play.
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('.yt-lite');
  if (!b) return;
  var f = document.createElement('iframe');
  f.src = 'https://www.youtube.com/embed/' + b.getAttribute('data-vid') + '?autoplay=1&rel=0&modestbranding=1';
  f.title = b.getAttribute('aria-label') || 'Video';
  f.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture'; f.allowFullscreen = true;
  f.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0';
  b.replaceWith(f);
});

// ── ZIP AVAILABILITY CHECK (2026-12-17) ───────────────────────────────
// Every inline lead form (homepage hero + footer, form[data-survey-form] lead cards) now asks for a service-area
// ZIP first. "Check Availability" runs a short, honest check: it looks the ZIP up (city/state) and checks the LIVE
// strategy-session calendar for openings. It never claims territory exclusivity (VIP tier only). Then the
// name/email/phone fields slide in and the normal flow continues (partial capture, popup, calendar).
// ZIP -> GHL postal_code, "City, ST" -> market (01.3 New Lead – Website already maps both).
(function () {
  var CSS = ".zc-hide{display:none!important}.zc-status{margin-top:12px;font-size:13.5px;line-height:1.5;color:#4b4b4b;min-height:0}"
    + ".zc-step{display:flex;align-items:center;gap:8px;margin:5px 0;opacity:.55}.zc-step.on{opacity:1}.zc-step.ok{opacity:1;color:#1f7a4d}"
    + ".zc-dot{width:9px;height:9px;border-radius:50%;background:#c7963f;flex:0 0 9px}.zc-step.on .zc-dot{animation:zcPulse .9s ease-in-out infinite}"
    + ".zc-step.ok .zc-dot{background:#1f9d5c;animation:none}@keyframes zcPulse{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.6);opacity:.45}}"
    + ".zc-result{margin-top:12px;padding:12px 14px;border-radius:10px;background:#f2f8f4;border:1px solid #cfe7d8;color:#1d3b2a;font-size:14px;line-height:1.5}"
    + ".zc-city{margin:8px 0 0;font-size:14px;color:#4b4b4b;display:flex;align-items:center;gap:7px;min-height:0}.zc-city:empty{display:none}"
    + ".zc-city.zc-found,.zc-city.zc-found b{color:#14532d!important;opacity:1!important}.zc-found b{font-weight:700}.zc-city.zc-miss{color:#b42318!important;opacity:1!important;font-size:13px}.zc-city.zc-looking{color:#4b4b4b!important;opacity:1!important}"
    + ".zc-pin{width:12px;height:16px;flex:0 0 12px;background:#c7963f;-webkit-mask:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 16'%3E%3Cpath d='M6 0a6 6 0 0 0-6 6c0 4.5 6 10 6 10s6-5.5 6-10a6 6 0 0 0-6-6zm0 8.3A2.3 2.3 0 1 1 6 3.7a2.3 2.3 0 0 1 0 4.6z'/%3E%3C/svg%3E\") center/contain no-repeat;mask:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 16'%3E%3Cpath d='M6 0a6 6 0 0 0-6 6c0 4.5 6 10 6 10s6-5.5 6-10a6 6 0 0 0-6-6zm0 8.3A2.3 2.3 0 1 1 6 3.7a2.3 2.3 0 0 1 0 4.6z'/%3E%3C/svg%3E\") center/contain no-repeat}"
    + ".zc-found .zc-pin{background:#1f9d5c}.zc-looking .zc-pin{animation:zcPulse .9s ease-in-out infinite}"
    + ".zc-result b{color:#14532d}.zc-err{color:#b42318;font-size:13px;margin-top:6px}.zc-zip{letter-spacing:.06em}";
  function css() { if (document.getElementById('zcCss')) return; var st = document.createElement('style'); st.id = 'zcCss'; st.textContent = CSS; document.head.appendChild(st); }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function timeout(p, ms) { return Promise.race([p, wait(ms).then(function () { return null; })]); }
  var zcCache = {};
  function lookup(zip) {
    if (zcCache[zip]) return zcCache[zip];
    return zcCache[zip] = timeout(fetch('https://api.zippopotam.us/us/' + zip).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { var pl = d && d.places && d.places[0]; return pl ? (pl['place name'] + ', ' + pl['state abbreviation']) : ''; })
      .catch(function () { return ''; }), 2500);
  }
  function openings() {
    if (typeof svFetchSlots !== 'function') return Promise.resolve(null);
    return timeout(svFetchSlots('yes').then(function (d) { return Object.keys((d && d.days) || {}).length; }).catch(function () { return null; }), 6000);
  }
  function enhance(form) {
    if (form.__zc) return; form.__zc = true; css();
    var btn = form.querySelector('button[type="submit"], button:not([type])');
    if (!btn) return;
    var hide = [].slice.call(form.querySelectorAll('label, input:not([type="hidden"])')).concat([btn]);
    var uid = 'zc' + Math.random().toString(36).slice(2, 7);
    var box = document.createElement('div'); box.className = 'zc';
    box.innerHTML = '<label for="' + uid + '">Your service area ZIP</label>'
      + '<input id="' + uid + '" class="zc-zip" type="text" inputmode="numeric" autocomplete="postal-code" maxlength="5" placeholder="e.g. 37203" aria-describedby="' + uid + 's">'
      + '<p class="zc-city" aria-live="polite"></p>'
      + '<p class="zc-err zc-hide" role="alert">Enter a 5-digit US ZIP code.</p>'
      + '<button type="button" class="' + btn.className + '">Check Availability &rarr;</button>'
      + '<div class="zc-status" id="' + uid + 's" aria-live="polite"></div>';
    var first = form.querySelector('label, input:not([type="hidden"])');
    form.insertBefore(box, first);
    hide.forEach(function (el) { el.classList.add('zc-hide'); });
    var zin = box.querySelector('input'), go = box.querySelector('button'), err = box.querySelector('.zc-err'), status = box.querySelector('.zc-status');
    var cityEl = box.querySelector('.zc-city');
    zin.addEventListener('input', function () {
      zin.value = zin.value.replace(/\D/g, '').slice(0, 5); err.classList.add('zc-hide');
      var z = zin.value;
      if (z.length < 5) { cityEl.innerHTML = ''; cityEl.className = 'zc-city'; return; }
      cityEl.className = 'zc-city zc-looking'; cityEl.innerHTML = '<span class="zc-pin"></span>Finding ' + z + '&hellip;';
      lookup(z).then(function (city) {
        if (zin.value !== z) return;
        if (city) { cityEl.className = 'zc-city zc-found'; cityEl.innerHTML = '<span class="zc-pin"></span><b>' + city + '</b>'; }
        else { cityEl.className = 'zc-city zc-miss'; cityEl.textContent = 'We couldn\u2019t find that ZIP. Double-check it?'; }
      });
    });
    zin.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); run(); } });
    go.addEventListener('click', run);
    var busy = false;
    function step(txt) { var d = document.createElement('div'); d.className = 'zc-step on'; d.innerHTML = '<span class="zc-dot"></span><span>' + txt + '</span>'; status.appendChild(d); return d; }
    function done(d, txt) { d.className = 'zc-step ok'; if (txt) d.lastChild.textContent = txt; }
    function run() {
      if (busy) return;
      var zip = zin.value;
      if (!/^\d{5}$/.test(zip)) { err.classList.remove('zc-hide'); zin.focus(); return; }
      busy = true; go.disabled = true; zin.readOnly = true; status.innerHTML = '';
      try { if (window.mjcJourney) mjcJourney.track('zip_check', { label: zip + ' ' + location.pathname }); } catch (x) {}
      try { if (typeof clarity === 'function') clarity('set', 'zip_check', zip); } catch (x) {}
      var pCity = lookup(zip), pOpen = openings();
      var s1 = step('Looking up ' + zip + '&hellip;');
      pCity.then(function (city) {
        return wait(900).then(function () {
          done(s1, city ? zip + ' \u00b7 ' + city : zip);
          var s2 = step('Checking strategy session openings&hellip;');
          return Promise.all([pOpen, wait(1100)]).then(function (r) {
            var n = r[0];
            done(s2, n ? 'Openings found on the calendar' : 'Calendar checked');
            window.svZip = zip;
            var hid = document.getElementById('svCity'); if (hid) hid.value = city || '';
            window.svMarket = city || '';
            var where = city ? '<b>' + city + '</b> (' + zip + ')' : '<b>' + zip + '</b>';
            var res = document.createElement('div'); res.className = 'zc-result';
            res.innerHTML = n
              ? '&#10003; ' + where + ': we can take on contractors in your area, and there are strategy session openings this week. Where should we send your times?'
              : '&#10003; ' + where + ': we can take on contractors in your area. The calendar is tight right now, so leave your info and we&rsquo;ll find you a time.';
            status.appendChild(res);
            box.querySelector('label').classList.add('zc-hide'); zin.classList.add('zc-hide'); go.classList.add('zc-hide'); cityEl.classList.add('zc-hide');
            hide.forEach(function (el) { el.classList.remove('zc-hide'); });
            btn.innerHTML = 'See Open Times &rarr;';
            var f1 = form.querySelector('input:not([type="hidden"]):not(.zc-zip)'); if (f1) try { f1.focus({ preventScroll: true }); } catch (x) {}
          });
        });
      });
    }
  }
  function init() {
    var forms = [].slice.call(document.querySelectorAll('form[data-survey-form], form.leadcard'));
    forms.forEach(function (f) { if (f.querySelector('input[type="tel"]')) enhance(f); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
