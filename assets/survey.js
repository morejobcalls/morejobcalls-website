/* MoreJobCalls site-wide strategy-call survey (2026-12-16).
   One survey for every "Get More Job Calls" / "Book a strategy call" button on morejobcalls.com.
   Any link to the apply.morejobcalls.com root opens this modal instead of the deck-builder apply funnel,
   so a roofer clicking from a blog gets the trade picker, not a decking funnel.
   Since 2026-12-17 this file is the ONLY copy: the homepage loads it too (its inline survey was removed). Homepage events keep their old 'homepage survey' labels. */
(function () {
  if (window.__mjcSurvey) return; window.__mjcSurvey = true;
  var SV_CSS = "#surveyModal { display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:9999;background:rgba(0,0,0,.78);overflow-y:auto;padding:32px 16px; }\n.sv-card { position:relative;max-width:600px;margin:0 auto;background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 32px 80px rgba(0,0,0,.45); }\n.sv-close { position:absolute;top:14px;right:16px;z-index:20;background:rgba(255,255,255,.12);border:none;cursor:pointer;color:rgba(255,255,255,.8);width:34px;height:34px;border-radius:50%;font-size:18px;display:flex;align-items:center;justify-content:center;transition:background .15s; }\n.sv-close:hover { background:rgba(255,255,255,.22); }\n.sv-header { padding:26px 28px 20px;background:linear-gradient(135deg,#1e1e1e 0%,#2D2D2D 100%); }\n.sv-tag { font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#c7963f;margin-bottom:6px; }\n.sv-header h3 { font-family:'Inter',sans-serif;font-size:1.25rem;font-weight:800;line-height:1.25;color:#fff;margin:0; }\n.sv-progress-track { height:3px;background:#e8e3db; }\n.sv-progress-fill { height:3px;background:#c7963f;transition:width .4s cubic-bezier(.4,0,.2,1); }\n.sv-body { padding:28px 28px 24px; }\n.sv-step { display:none; }\n.sv-step.sv-active { display:block; }\n.sv-step-label { font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#ab8032;margin-bottom:8px; }\n.sv-q { font-family:'Inter',sans-serif;font-size:1.25rem;font-weight:800;color:#1a1a1a;line-height:1.3;margin-bottom:6px; }\n.sv-sub { font-size:13px;color:#6B7280;margin-bottom:18px;line-height:1.5; }\n.sv-tiles { display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:9px;margin-bottom:22px; }\n.sv-tile { border:2px solid #E8E3DB;border-radius:12px;padding:14px 8px 12px;text-align:center;cursor:pointer;transition:border-color .15s,background .15s,transform .1s;background:#fff;user-select:none; }\n.sv-tile:hover { border-color:#c7963f;background:#faf6ee;transform:translateY(-1px); }\n.sv-tile.sv-sel { border-color:#c7963f;background:#f5efe2;box-shadow:0 0 0 3px rgba(199,150,63,.15); }\n.sv-tile-icon { font-size:26px;display:block;margin-bottom:5px; }\n.sv-tile-lbl { font-size:12px;font-weight:700;color:#1a1a1a;line-height:1.2; }\n.sv-opts { display:flex;flex-direction:column;gap:9px;margin-bottom:22px; }\n.sv-opt { border:2px solid #E8E3DB;border-radius:11px;padding:14px 16px;cursor:pointer;transition:border-color .15s,background .15s;background:#fff;display:flex;align-items:center;gap:13px;user-select:none; }\n.sv-opt:hover { border-color:#c7963f;background:#faf6ee; }\n.sv-opt.sv-sel { border-color:#c7963f;background:#f5efe2;box-shadow:0 0 0 3px rgba(199,150,63,.12); }\n.sv-radio { width:20px;height:20px;border-radius:50%;border:2px solid #D1D5DB;flex-shrink:0;position:relative;transition:border-color .15s; }\n.sv-opt.sv-sel .sv-radio { border-color:#c7963f;background:#c7963f; }\n.sv-opt.sv-sel .sv-radio::after { content:'';position:absolute;inset:4px;background:#1a1a1a;border-radius:50%; }\n.sv-opt-text { font-size:14px;font-weight:700;color:#1a1a1a; }\n.sv-opt-hint { font-size:12px;color:#9CA3AF;margin-top:1px; }\n.sv-fields { display:flex;flex-direction:column;gap:13px;margin-bottom:22px; }\n.sv-row { display:grid;grid-template-columns:1fr 1fr;gap:13px; }\n@media(max-width:480px){.sv-row { grid-template-columns:1fr; }}\n.sv-field label { display:block;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#6B7280;margin-bottom:5px; }\n.sv-field input { width:100%;border:2px solid #E8E3DB;border-radius:9px;padding:12px 13px;font-size:14px;font-family:'Inter',sans-serif;color:#1a1a1a;outline:none;transition:border-color .15s;box-sizing:border-box; }\n.sv-field input:focus { border-color:#c7963f; }\n.sv-field input::placeholder { color:#C4C4C4; }\n.sv-nav { display:flex;align-items:center;justify-content:space-between;padding-top:4px; }\n.sv-back { background:none;border:none;color:#9CA3AF;font-size:13px;font-weight:600;cursor:pointer;padding:8px 0;font-family:'Inter',sans-serif;transition:color .15s; }\n.sv-back:hover { color:#4B5563; }\n.sv-next { background:#c7963f;color:#1a1a1a;border:none;border-radius:9px;padding:13px 28px;font-family:'Inter',sans-serif;font-size:14px;font-weight:800;cursor:pointer;transition:background .15s,transform .1s,box-shadow .15s;box-shadow:0 4px 18px rgba(199,150,63,.4); }\n.sv-next:hover:not(:disabled) { background:#ab8032;transform:translateY(-1px);box-shadow:0 6px 22px rgba(199,150,63,.5); }\n.sv-next:disabled { opacity:.35;cursor:not-allowed;transform:none;box-shadow:none; }\n.sv-confirm { text-align:center;padding:16px 0 8px; }\n.sv-confirm-check { width:64px;height:64px;background:#c7963f;border-radius:50%;margin:0 auto 18px;display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:900;color:#1a1a1a; }\n.sv-confirm h3 { font-family:'Inter',sans-serif;font-size:1.4rem;font-weight:800;color:#1a1a1a;margin-bottom:10px; }\n.sv-confirm p { font-size:14px;color:#6B7280;line-height:1.7;max-width:360px;margin:0 auto 10px; }\n.sv-cal-state { text-align:center;font-size:14px;color:#6B7280;padding:18px 0 8px;line-height:1.6; }\n.sv-cal-state a { color:#ab8032;font-weight:700; }\n.sv-days { display:flex;gap:8px;overflow-x:auto;padding:4px 2px 10px;margin:8px -2px 6px;-webkit-overflow-scrolling:touch; }\n.sv-day { flex:1 0 auto;min-width:84px;border:2px solid #E8E3DB;border-radius:11px;background:#fff;padding:9px 10px;text-align:center;cursor:pointer;font-family:'Inter',sans-serif;transition:border-color .15s,background .15s; }\n.sv-day span { display:block; }\n.sv-day-dow { font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#6B7280; }\n.sv-day-date { font-size:15px;font-weight:800;color:#1a1a1a; }\n.sv-day.sv-sel { border-color:#1a1a1a;background:#1a1a1a; }\n.sv-day.sv-sel span { color:#fff; }\n.sv-slots { display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:6px; }\n@media(max-width:400px){.sv-slots { grid-template-columns:repeat(2,1fr); }}\n.sv-slot { border:2px solid #E8E3DB;border-radius:10px;background:#fff;padding:12px 6px;font-family:'Inter',sans-serif;font-size:14px;font-weight:700;color:#1a1a1a;cursor:pointer;transition:border-color .15s,background .15s; }\n.sv-slot:hover { border-color:#c7963f;background:#faf6ee; }\n.sv-slot.sv-sel { border-color:#c7963f;background:#c7963f; }\n.sv-book { border-top:1px solid #E8E3DB;margin-top:16px;padding-top:16px;text-align:center; }\n.sv-book-when { font-size:14px;color:#6B7280;margin-bottom:12px; }\n.sv-book-when strong { color:#1a1a1a; }\n.sv-book-err { font-size:13px;font-weight:700;color:#B91C1C;margin-bottom:10px; }\n.sv-book-btn { width:100%; }";
  var SV_HTML = "<div id=\"surveyModal\">\n  <div class=\"sv-card\">\n    <button class=\"sv-close\" onclick=\"closeSurveyModal()\">&#x2715;</button>\n\n    <div class=\"sv-header\">\n      <p class=\"sv-tag\">Free Strategy Call &mdash; Limited Spots</p>\n      <h3>Your Market Has Leads Your Competitors Are Stealing Right Now.</h3>\n    </div>\n\n    <div class=\"sv-progress-track\">\n      <div class=\"sv-progress-fill\" id=\"svProgress\" style=\"width:25%\"></div>\n    </div>\n\n    <div class=\"sv-body\">\n\n      <!-- STEP 1 \u2014 Trade -->\n      <div class=\"sv-step sv-active\" id=\"sv1\">\n        <p class=\"sv-step-label\">Step 1 of 4</p>\n        <p class=\"sv-q\">What trade are you in?</p>\n        <p class=\"sv-sub\">Pick the one that best describes your business.</p>\n        <div class=\"sv-tiles\" id=\"svTrades\"></div>\n        <div class=\"sv-nav\">\n          <span></span>\n          <button class=\"sv-next\" id=\"svN1\" onclick=\"svNext(1)\" disabled>Next &rarr;</button>\n        </div>\n      </div>\n\n      <!-- STEP 2 \u2014 Size -->\n      <div class=\"sv-step\" id=\"sv2\">\n        <p class=\"sv-step-label\">Step 2 of 4</p>\n        <p class=\"sv-q\">How big is your operation?</p>\n        <p class=\"sv-sub\">Give us a rough idea of your crew size.</p>\n        <div class=\"sv-opts\" id=\"svSizes\"></div>\n        <div class=\"sv-nav\">\n          <button class=\"sv-back\" onclick=\"svBack(2)\">&larr; Back</button>\n          <button class=\"sv-next\" id=\"svN2\" onclick=\"svNext(2)\" disabled>Next &rarr;</button>\n        </div>\n      </div>\n\n      <!-- STEP 3 \u2014 Revenue + Challenge -->\n      <div class=\"sv-step\" id=\"sv3\">\n        <p class=\"sv-step-label\">Step 3 of 4</p>\n        <p class=\"sv-q\">What's your current situation?</p>\n        <p class=\"sv-sub\" style=\"margin-bottom:10px;\">Annual revenue</p>\n        <div class=\"sv-opts\" id=\"svRevenue\"></div>\n        <p class=\"sv-sub\" style=\"margin-top:16px;margin-bottom:10px;\">Biggest challenge</p>\n        <div class=\"sv-opts\" id=\"svChallenge\"></div>\n        <p class=\"sv-sub\" style=\"margin-top:16px;margin-bottom:10px;\">How soon do you want to start?</p>\n        <div class=\"sv-opts\" id=\"svTiming\"></div>\n        <div class=\"sv-nav\">\n          <button class=\"sv-back\" onclick=\"svBack(3)\">&larr; Back</button>\n          <button class=\"sv-next\" id=\"svN3\" onclick=\"svNext(3)\" disabled>Next &rarr;</button>\n        </div>\n      </div>\n\n      <!-- STEP 4 \u2014 Contact -->\n      <div class=\"sv-step\" id=\"sv4\">\n        <p class=\"sv-step-label\">Step 4 of 4</p>\n        <p class=\"sv-q\">Where should we reach you?</p>\n        <p class=\"sv-sub\">We'll call to schedule your free strategy session.</p>\n        <div class=\"sv-fields\">\n          <div class=\"sv-row\">\n            <div class=\"sv-field\"><label>First Name</label><input type=\"text\" id=\"svFirst\" placeholder=\"John\" oninput=\"svCheck4()\"></div>\n            <div class=\"sv-field\"><label>Last Name</label><input type=\"text\" id=\"svLast\" placeholder=\"Smith\" oninput=\"svCheck4()\"></div>\n          </div>\n          <div class=\"sv-row\">\n            <div class=\"sv-field\"><label>Phone</label><input type=\"tel\" id=\"svPhone\" placeholder=\"(555) 123-4567\" oninput=\"svCheck4()\"></div>\n            <div class=\"sv-field\"><label>Email</label><input type=\"email\" id=\"svEmail\" placeholder=\"john@business.com\" oninput=\"svCheck4()\"></div>\n          </div>\n          <div class=\"sv-field\"><label>Business Name</label><input type=\"text\" id=\"svBiz\" placeholder=\"Smith Outdoor Living\" oninput=\"svCheck4()\"></div>\n          <div class=\"sv-field\"><label>Your City / Market</label><input type=\"text\" id=\"svCity\" placeholder=\"Phoenix, AZ\" oninput=\"svCheck4()\"></div>\n        </div>\n        <div class=\"sv-nav\">\n          <button class=\"sv-back\" onclick=\"svBack(4)\">&larr; Back</button>\n          <button class=\"sv-next\" id=\"svN4\" onclick=\"svSubmit()\" disabled>Get My Strategy Call &rarr;</button>\n        </div>\n      </div>\n\n      <!-- DONE \u2014 native slot picker. Replaced the GHL booking-widget iframe on 2026-09-08:\n           the widget renders NO time slots below ~1024px of width (every phone + this 600px modal),\n           so nobody could book. Slots/bookings now go through the mjc-self-book Worker, same as\n           apply.morejobcalls.com/book/. -->\n      <div class=\"sv-step\" id=\"svDone\">\n        <div class=\"sv-confirm\">\n          <div class=\"sv-confirm-check\">&#10003;</div>\n          <h3>You're In &mdash; Now Lock In Your Strategy Call</h3>\n          <p>Pick a time below. 45 minutes on Google Meet &middot; times shown in <span id=\"svTz\">your time zone</span>.</p>\n        </div>\n        <div id=\"svCalLoading\" class=\"sv-cal-state\">Loading open times&hellip;</div>\n        <div id=\"svCalLive\" style=\"display:none;\">\n          <div class=\"sv-days\" id=\"svDays\"></div>\n          <div class=\"sv-slots\" id=\"svSlots\"></div>\n          <div class=\"sv-book\" id=\"svBookBox\" style=\"display:none;\">\n            <p class=\"sv-book-when\">Locking in <strong id=\"svWhen\"></strong></p>\n            <p class=\"sv-book-err\" id=\"svBookErr\" style=\"display:none;\"></p>\n            <button type=\"button\" class=\"sv-next sv-book-btn\" id=\"svBookBtn\" onclick=\"svBook()\">Lock In My Call &rarr;</button>\n          </div>\n        </div>\n        <div id=\"svCalEmpty\" class=\"sv-cal-state\" style=\"display:none;\">\n          <p><strong>The next few days are spoken for.</strong></p>\n          <p>Text us at <a href=\"sms:+15012632597\">(501) 263-2597</a> and we'll find you a time.</p>\n        </div>\n        <div id=\"svCalError\" class=\"sv-cal-state\" style=\"display:none;\">\n          <p><strong>Couldn't load the calendar.</strong></p>\n          <p><a href=\"#\" onclick=\"svLoadSlots(event, true)\">Try again</a> or text us at <a href=\"sms:+15012632597\">(501) 263-2597</a>.</p>\n        </div>\n      </div>\n\n    </div>\n  </div>\n</div>";
  function svInject() {
    if (document.getElementById('surveyModal')) return;
    var st = document.createElement('style'); st.textContent = SV_CSS; document.head.appendChild(st);
    var w = document.createElement('div'); w.innerHTML = SV_HTML; document.body.appendChild(w.firstElementChild);
  }
  window.__svInject = svInject;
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
    var email = g('svEmail'), phone = g('svPhone'), digits = phone.replace(/\D/g, '');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) && digits.length < 10) return;
    svPartialSent = true;
    var q = new URLSearchParams(location.search);
    var body = {
      lead_stage: 'partial', partial_step: step || 'contact-info',
      first_name: g('svFirst'), last_name: g('svLast'), full_name: (g('svFirst') + ' ' + g('svLast')).trim(),
      email: email, phone: phone, business_name: g('svBiz'), market: g('svCity'),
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
  {icon:'🌳',lbl:'Other Outdoor Living'},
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
function svRender() {
  // Trades
  var th = document.getElementById('svTrades');
  th.innerHTML = TRADES.map(function(t) {
    return '<div class="sv-tile" onclick="svPickTile(this,\'trade\',\''+t.lbl+'\')">'
      +'<span class="sv-tile-icon">'+t.icon+'</span>'
      +'<span class="sv-tile-lbl">'+t.lbl+'</span>'
      +'</div>';
  }).join('');

  // Sizes
  svRenderOpts('svSizes', SIZES, 'size');
  // Revenue
  svRenderOpts('svRevenue', REVENUES, 'revenue');
  // Challenge
  svRenderOpts('svChallenge', CHALLENGES, 'challenge');
  svRenderOpts('svTiming', TIMINGS, 'timing');
}

function svRenderOpts(id, items, key) {
  document.getElementById(id).innerHTML = items.map(function(o) {
    var hint = o.hint ? '<div class="sv-opt-hint">'+o.hint+'</div>' : '';
    var sendVal = (o.send || o.val).replace(/'/g,"\\'");
    return '<div class="sv-opt" onclick="svPickOpt(this,\''+key+'\',\''+sendVal+'\')">'
      +'<div class="sv-radio"></div>'
      +'<div><div class="sv-opt-text">'+o.val+'</div>'+hint+'</div>'
      +'</div>';
  }).join('');
}

// ── SELECTION ────────────────────────────────────────
function svPickTile(el, key, val) {
  el.closest('.sv-tiles').querySelectorAll('.sv-tile').forEach(function(t){ t.classList.remove('sv-sel'); });
  el.classList.add('sv-sel');
  sv[key] = val;
  document.getElementById('svN1').disabled = false;
  // Step 1 has only one question — auto-advance
  setTimeout(function(){ svNext(1); }, 320);
}

function svPickOpt(el, key, val) {
  el.closest('.sv-opts').querySelectorAll('.sv-opt').forEach(function(o){ o.classList.remove('sv-sel'); });
  el.classList.add('sv-sel');
  sv[key] = val;

  if (key === 'size') {
    // Step 2 has only one question — auto-advance
    document.getElementById('svN2').disabled = false;
    setTimeout(function(){ svNext(2); }, 320);
  }

  if (key === 'revenue' || key === 'challenge' || key === 'timing') {
    var allDone = sv.revenue && sv.challenge && sv.timing;
    document.getElementById('svN3').disabled = !allDone;
    // Step 3 has three questions — only auto-advance when all are answered
    if (allDone) setTimeout(function(){ svNext(3); }, 320);
  }
}

function svCheck4() {
  var ok = document.getElementById('svFirst').value.trim()
    && document.getElementById('svPhone').value.trim()
    && document.getElementById('svEmail').value.trim();
  document.getElementById('svN4').disabled = !ok;
}

// ── NAVIGATION ───────────────────────────────────────
var SV_STEPS = ['sv1','sv2','sv3','sv4','svDone'];
var svCurrent = 1;

function svShowStep(n) {
  try { if (window.mjcJourney && n > 1) mjcJourney.track('survey_step', { label: (location.pathname === '/' ? 'homepage step ' + n : 'site survey step ' + n + ' ' + location.pathname) }); } catch (e) {}
  SV_STEPS.forEach(function(id){ document.getElementById(id).classList.remove('sv-active'); });
  var id = (n === 'Done') ? 'svDone' : 'sv'+n;
  document.getElementById(id).classList.add('sv-active');
  svCurrent = n;
  try { if (typeof clarity === 'function') clarity('set', 'survey_step', String(n)); } catch (e) {}
  var pct = n === 'Done' ? 100 : (n / 4) * 100;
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
    phone:          document.getElementById('svPhone').value.trim(),
    email:          document.getElementById('svEmail').value.trim(),
    business_name:  document.getElementById('svBiz').value.trim(),
    market:         document.getElementById('svCity').value.trim(),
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
      var page = (svLead.icp === 'no') ? '/scheduled/' : '/confirmation/';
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
    openSurveyModal();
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
