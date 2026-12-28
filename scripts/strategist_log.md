# MJC Outrank — weekly strategist log

Maintained by the "MJC Outrank — Weekly Strategist" routine. One dated entry per run:
scoreboard numbers, movers, rival changes, backlog changes, and the binding constraint.
The strategist edits only `scripts/`. Site pages belong to the daily Builder routine.

---

## 2026-09-14 — first strategist run. Baseline established. Constraint: INDEXATION.

### Scoreboard (snapshot 2026-09-12, 2 days old — the Action is healthy)
| metric | value | vs 2026-09-10 |
|---|---|---|
| beats both (core 12) | 0/12 | 0/12 — flat |
| beats DBM | 0 | flat |
| beats Slamdot | 0 | flat |
| MJC in top 50 | 0 | flat |
| MJC in top 10 | 0 | flat |

Only two snapshots exist (09-10, 09-12), so there is no 7-day-earlier comparison yet.
The 7-day window opens on the 2026-09-17 run.

**Movers: none, up or down.** MJC does not appear in the top 50 on any of the 20 tracked
keywords, in either snapshot. Scrape depth was 40–50 results per keyword, so the crawl is
working; there is simply nothing of ours in it.

**Striking distance (#11–30): none.** Nothing to promote to the top of the backlog this
week, because nothing is ranking at all.

Rival positions are unchanged across both snapshots. DBM holds #1 on `deck builder
marketing`, `marketing for deck builders`, `deck builder marketing agency` and `best
marketing agency for deck builders`. Slamdot holds #1 on `deck builder seo`.

### Binding constraint: INDEXATION
Not on-page, and not (yet) authority. The evidence:

1. **Two tracked keywords are open field** — `outdoor living contractor marketing` and
   `patio cover marketing` have no rival in the top 50 either. MJC has a page targeting
   each. An indexed page on an uncontested commercial phrase lands *somewhere* in a top
   50. Ours lands nowhere.
2. **A branded search does not surface the domain.** Searching the brand plus the literal
   string `morejobcalls.com` returns the Manifest profile for MoreJobCalls.com LLC and a
   pile of competitors — but not morejobcalls.com itself. A site Google has indexed always
   wins its own brand.
3. **Nothing technical is blocking it.** Checked this run: homepage, pillar, newest learn
   page, sitemap and robots all return 200 to a browser UA; canonicals are self-referential
   and correct; `robots.txt` allows everything (AI crawlers explicitly); the only `noindex`
   on the site is `/start/`, which is the funnel page and is meant to be excluded. The
   36-URL sitemap covers every content page on disk — the four that are missing
   (brand-guidelines, /start/, /privacy/, /terms/) are all deliberate.
4. **There is no discovery path.** Per `authority_pipeline.md`, MJC's ~449 "referring
   domains" are a third-party spam redirect network, not real links. Only 4 of 35 footer
   credits are live, and those are correctly `rel=nofollow`. So Google has almost no
   legitimate route to crawl the site, and no reason to prioritize it.

That combination is a crawl/discovery problem, and the lever is Google Search Console:
submit the sitemap, then request indexing on the pillar and the newest pages. Until MJC
appears in *a* top 50, "no movement" is not evidence that the pages are wrong — so do not
let it trigger an on-page rewrite of work that has never been seen.

Authority is the constraint *after* this one, and the footer-credit program plus the
directory listings are the right answer to it. But links cannot lift a page Google has not
indexed, so sequencing matters: indexation first, then authority.

### Rival watch
First run, so `scripts/rival_urls.json` is a **baseline, not a diff**: 280 DBM URLs
(post + page + learn + case-study sitemaps) and 9 Slamdot URLs matching deck|decking|
contractor. Next week's run reports genuine new pages against this.

Two rival-gap topics found on Slamdot with no MJC equivalent — both added to Phase 2:
- `/blog/5-lead-magnet-ideas-for-deck-builders-that-attract-real-clients/`
- `/blog/3-proven-ways-to-boost-referrals-for-your-decking-business/`

Slamdot's `/blog/the-local-seo-blueprint-for-deck-builders-...` is deliberately **not**
queued: `/learn/deck-builder-seo/` already owns that keyword space and a second page would
cannibalize it.

New domains in the live top 10 that the tracker does not follow:
- **growthdeckmarketing.com** — closest positioning to MJC yet ("predictable, qualified
  booked estimates for deck builders", paid ads + CRM + in-house qualification). Worth
  adding to the tracker if it holds a top-10 spot next week.
- **hardscapemarketingcrew.com** — "5 Best Deck Builder Marketing Agencies in 2026",
  ranking on core terms. Already in `authority_pipeline.md` as a listicle-inclusion pitch;
  this run confirms it is live in the SERP and worth Spencer's time.
- townsquareinteractive.com and contractorsassociation.org also appear on
  `marketing for deck builders`.

### Footer credits: 4 of 35 live (up 1)
All three previously-live credits re-verified, no regressions:
bivianocontracting.com, oasiscustomdecks.com, mrpatiocover.com.

**bivianomodularbuilders.com flipped candidate → live** (verified, correct target and rel).
`thewindowprofessor.pro` remains a candidate, no anchor found.

All 30 GHL funnels remain `pending-va` — none has the credit yet. That is the single
largest uncashed item in the program: 30 contractor domains, already owned, already
carrying the client relationship, worth more as crawl paths right now than as link equity.

### Backlog changes
- Added the indexation read as a standing note at the top of the queue, so the Builder
  does not misread flat rankings as bad pages.
- Re-ordered Phase 1 by field weakness now that the scoreboard has real rival positions
  (the previous annotations were stale): `facebook-ads-for-deck-builders` stays first and
  is now clearly the best bet — DBM sits at only #37 and Slamdot is absent, and it is the
  one topic where MJC has more real evidence than anything in the SERP.
  `how-to-get-more-deck-jobs` (DBM #22) moves ahead of `deck-builder-lead-generation`
  (DBM #8). `deck-builder-seo` moves to the end of Phase 1: Slamdot #1 and DBM #2 make it
  the hardest field we track, and we do not sell SEO.
- Refreshed every rival position annotation to the 2026-09-12 numbers.
- Added two Phase 2 rival-gap items (lead magnets, referrals).
- 15 unchecked Phase 1/2 items queued. Phase 3 untouched.

---

## 2026-09-21 — Google scoreboard DARK (Apify 403). AI panel 0/108, retrieval 0%. Constraint: INDEXATION/RETRIEVAL.

### Google scoreboard — NO DATA, the Action is failing
`scripts/rank_history.jsonl` still ends at **2026-09-14**, 7 days stale. I dispatched the
tracker manually this run to get a definitive cause: run
[35598221456](https://github.com/morejobcalls/morejobcalls-website/actions/runs/35598221456)
died in 6 seconds with `urllib.error.HTTPError: HTTP Error 403: Forbidden` from Apify.
Same cause as 2026-09-17, unchanged: **Apify monthly usage hard limit**, not a missing
secret. The `set -o pipefail` fix added after 09-17 worked exactly as intended — the 09-17
run reported green with no data, this one is correctly red.

Two scheduled runs (09-17, 09-21) have now produced nothing. **Spencer must raise the Apify
monthly limit or plan; nothing else in the Google half of this program can move until he
does.** Last known positions (2026-09-12/14, unchanged across all three snapshots):

| metric | value |
|---|---|
| beats both (core 12) | 0/12 |
| beats DBM / beats Slamdot | 0 / 0 |
| MJC in top 50 / top 10 | 0 / 0 |

**Movers: none measurable.** **Striking distance (#11–30): none measurable** — not "none
exist", none visible. No keyword-driven re-ordering of the backlog was possible this week,
so the queue was re-planned from the AI scoreboard instead.

### AI-answer (LLMO) scoreboard — fresh, and much better instrumented
The probe Action has been upgraded since last run. Monday now runs `llmo_panel.py`: 18
questions x 2 phrasings x 3 runs = **108 grounded answers**, reported as a mention *rate*
with a confidence interval rather than a single X/18 (AI brand lists are non-deterministic;
one run is noise).

| metric (2026-09-21 panel, Claude/Brave, 108 answers) | value |
|---|---|
| MJC mention rate | **0.0%** (95% CI 0.0–3.4%) |
| hire-intent mention rate | 0.0% |
| **retrieval rate** | **0.0%** |
| cited rate | 0.0% |
| most-cited domains | deckbuildermarketers 23.1%, clicksgeek 19.4%, constructionleadpro 19.4%, deckfencemarketers 18.5%, hardscapemarketingcrew 15.7% |
| most-named brands | Angi 46.3%, HomeAdvisor 38.9%, Thumbtack 35.2%, Deck Builder Marketers 20.4% |

Legacy 18-question grounded probe (2026-09-18, Thursday cadence, kept for trend continuity):
named **0/18**, hire-intent **0/13**, MJC URLs cited **0** — flat on the 09-18 baseline.
Change is not real at 2+ runs either way; both scoreboards are still at zero.

The number that matters is **retrieval 0.0%**. Across every web search those 108 answers
triggered, morejobcalls.com never came back as a result even once. That is not a ranking
problem or a persuasion problem — the engine never saw the pages.

### Binding constraint: INDEXATION / RETRIEVAL (unchanged from 2026-09-14, now confirmed twice over)
Last week's read was Google-only and could have been an Apify artifact. It is not. The
grounding index behind the panel is Brave/Bing, a completely separate crawl from Google's,
and it returns MJC on nothing. Two independent indexes agree.

Re-checked this run, all still clean: `/`, `/trades/deck-builder-marketing/`,
`/learn/deck-builder-marketing-companies-compared/`, `/sitemap.xml` and `/robots.txt` all
200 to a browser UA; robots allows everything including named AI crawlers; the sitemap is
now **43 URLs** (up from 36 — the builder's new pages are all in it). A literal
`"morejobcalls.com"` phrase search still returns competitors and not the domain.

So nothing on the site is wrong, and nothing on the site is the fix. The levers are all
submission and discovery: GSC sitemap + request-indexing, **Bing Webmaster Tools + IndexNow
(new this week — the panel proves Bing/Brave matters as much as Google for the AI half)**,
and real inbound links. The 30 undeployed footer credits are the largest uncashed discovery
asset in the program: 30 contractor domains already owned, worth more right now as crawl
paths than as link equity.

### Rival watch: quiet
Zero new and zero removed URLs vs the 2026-09-14 baseline — 280 DBM (post/page/learn/
case-study) and 9 Slamdot deck|decking|contractor URLs, byte-identical lists. DBM and
Slamdot published nothing in 7 days. `rival_urls.json` refreshed with the 09-21 diff note.

Live top 10 on the two headline keywords (MJC absent from both):
- **hardscapemarketingcrew.com/best-deck-builder-marketing-agencies/** is back in the top 10
  on `deck builder marketing` and takes 15.7% of all AI citations — while still serving a
  **404 "Article not found" body**. It is ranking and being cited on a stale title alone.
  Kept `dead` in the pipeline (nothing to pitch), flagged to recheck monthly.
- **growthdeckmarketing.com** holds its top-10 slot a second week running. Closest
  positioning to MJC of any rival ("qualified booked estimates for deck builders", paid ads
  + CRM + in-house qualification). It belongs in the tracked rival set — but `rank_tracker.py`
  is off-limits to this routine, so this is a request for Spencer/the builder.
- **deckfencemarketers.com** is new in the top 10 on `marketing for deck builders` *and*
  takes 18.5% of AI citations — the 4th-most-cited domain overall, ahead of Slamdot. Also
  worth tracking.
- townsquareinteractive.com and contractorsassociation.org still appear. The latter was
  checked and rejected as an authority target (InterNACHI eBook page, no vendor directory).

### Footer credits: 7 of 37 live (flat)
All seven re-verified live 2026-09-21 with correct target and `rel=nofollow`: apdecks.com,
bivianomodularbuilders.com, oasiscustomdecks.com, paynterconstruction.com,
thewindowprofessor.pro, bivianocontracting.com, mrpatiocover.com. **No regressions, no
missing credits.** (Registry holds 37 sites, not the ~35 in the routine prompt.)

All 30 GHL funnels remain `pending-va` — unchanged for a second week, and now the single
highest-value unblocked item given the retrieval constraint.

### AI-cited pages added to the authority pipeline (4)
Classified all 85 URLs in `llmo_citations.json`. Four new rows, all WebFetch-verified live:
- Silverback Strategies — "Best Digital Marketing Agencies for Roofing" (10 agencies,
  **states it updates quarterly** — the clearest standing re-pitch window in the file)
- Marketing LTB — "10 Best Roofing Digital Marketing Agencies in 2026" (publisher is not on
  its own list, so inclusion is not a competitive ask)
- Owl Roofing — "10 Best Roofing Marketing Companies (2026)" (written by a roofing
  *contractor* about vendors he actually uses — the most credible format an engine can cite)
- Capterra Services agency profile (DBM's profile was AI-cited but now 404s; low effort if a
  free provider profile can still be created)

Four were verified and **rejected** so nobody re-pitches them — Housecall Pro, Abstrakt,
InsideAdvisorPro and BuildFolio are all lists of lead *marketplaces*, not agencies. That
finding drove the week's top backlog item: the broadest hire-intent AI answers are built
from marketplace comparisons MJC can never be added to, so the only way into that cluster is
to rank our own page for it.

### Backlog changes
- Replaced the stale 09-14 strategist read with the 09-21 one (scoreboard dark + retrieval 0%).
- **New page rule:** never publish a self-ranked "best agencies" list with MJC at #1.
  Alphabetical, externally-sourced comparison pages are fine; rankings we top are not.
- Three new Phase 0 items, in order: `/learn/lead-generation-companies-for-contractors/`
  (most-cited cluster, written as a category guide not a ranking), then the
  `/trades/fence-company-marketing/` refresh (vertical #2, weakest rival field we track),
  then the `/trades/patio-cover-marketing/` refresh (open field — first page that will show
  us the day retrieval clears).
- Split the old combined patio+fence Phase 2 item, which targeted two keywords in one item
  against the page rules, and promoted both halves to Phase 0.
- Added a Phase 2 `/trades/roofing-leads/` refresh for **roofing marketing company**:
  vertical #3 is the one cluster where both an inclusion pitch and our own page have a path.
- 13 unchecked items queued in Phase 0/1/2. Phase 3 untouched.

---

## 2026-09-28 — Weekly strategist

### Google scoreboard: DARK for a third week (Apify hard limit, 4 consecutive failures)
`rank_history.jsonl` newest row is still **2026-09-14** — 14 days stale. The `rank-tracker.yml`
Action has failed on **every run since 09-17**: runs 7, 8 and 9 (09-21 dispatch, 09-21 schedule,
09-24 schedule) all ended `urllib.error.HTTPError: HTTP Error 403: Forbidden` from the Apify actor
call in `rank_tracker.py:105`. This is the **monthly usage hard limit**, not a missing secret —
the same cause diagnosed 2026-09-17, now unresolved for 11 days. **Spencer must raise the Apify
monthly limit or plan; nothing else restores position data.**

Last known scoreboard (2026-09-14, unchanged): beats both **0/12** · beats DBM 0 · beats Slamdot 0 ·
MJC top-50 **0** · top-10 **0**. Trend 09-10: 0/0 → 09-12: 0/0 → 09-14: 0/0. No movers can be
reported and **no striking-distance (#11-30) items can be promoted** — not because none exist, but
because nobody can see them.

### AI-answer (LLMO) scoreboard: 0/18, flat, and now precisely explained
Grounded probe `llmo_grounded_history.jsonl` latest **2026-09-24** (4 days old, Action healthy —
all 4 llmo-probe runs succeeded): **named 0/18**, hire-intent **0/13**, **MJC URLs cited 0**.
Identical to 09-18 and 09-21. Change vs ~7 days earlier: **none**, and flat across 3+ runs, so this
is real and not answer noise. The 108-answer panel (`llmo_panel_history.jsonl`, 09-21) agrees:
mention rate 0.0%, hire mention rate 0.0%, **retrieval rate 0.0%**, cited rate 0.0%.
Most-cited domains: deckbuildermarketers.com 23.1%, deckfencemarketers.com 19.4%,
contractorgorilla.com 17.6%, clicksgeek.com 17.6%, sociusmarketing.com 15.7%,
hardscapemarketingcrew.com 14.8%.

### BINDING CONSTRAINT: indexation — and this week it got a sharper diagnosis
Still indexation, third consecutive week, but the previous read ("nothing is retrievable") was
imprecise. This run's tests:
- A **domain-restricted** search returns `https://morejobcalls.com/` with a correct title and an
  accurate content summary → **the homepage IS in the index.**
- Three queries that exactly match deep pages — `patio cover marketing contractors`,
  `angi alternatives for deck builders exclusive appointments`, and the brand query — **all returned
  the homepage and nothing else**, although `/trades/patio-cover-marketing/` and
  `/learn/angi-alternatives-for-deck-builders/` both serve 200.
- An **unrestricted** `morejobcalls.com` search returns Bizapedia, The Manifest and a YouTube channel
  — third-party pages about MJC outrank MJC on its own brand name.
- Serving is fine: homepage, sitemap, robots and a deep trade page all 200; robots explicitly allows
  GPTBot/OAI-SearchBot. Crawl paths are fine: the homepage links all 10 trade pages, the /learn/ hub
  and 3 articles.

**Conclusion: only the homepage is indexed. Not one of the ~20 shipped /learn/ and /trades/ pages is.**
That single fact accounts for 0/18 by itself — the engine can only ever find the generic contractor
homepage, never the page written for the question. This is **crawl budget and trust on a DR-0 domain
with no real inbound links**, not architecture and not on-page. The lever is unchanged and still
unpulled: GSC sitemap + request indexing, Bing Webmaster + IndexNow, and real inbound links. The
**30 pending footer credits are now the highest-leverage unblocked item on the board** — 30 already-
indexed contractor domains linking *directly at deep /trades/ pages*, which is exactly the crawl
signal the deep pages lack.

### Rival watch: one new DBM URL, and it is not a content threat
DBM **281** URLs (was 280), zero removed. Slamdot unchanged at **9**. The one new page is
`/your-journey-with-deck-builder-marketers/` — a 3-step sales/onboarding funnel (H1 "Your Journey
with Deck Builder Marketers", exit-intent popup, strategy-call CTA), **not editorial and not a topic
gap**, so no backlog item was added. DBM has now published **no new editorial content in 14 days**.

Live top 10, both headline keywords (MJC absent from both):
- **footbridgemedia.com/who-we-help/deck-builder-marketing-seo** is **new in the top 10 on BOTH**
  `deck builder marketing` and `marketing for deck builders` — the only new domain this week.
- `linkedin.com/company/deckbuildermarketers` is the **#1 result for "deck builder marketing"**,
  above DBM's own homepage — and it is AI-cited. MJC has no LinkedIn company page.
- growthdeckmarketing.com, deckfencemarketers.com, hardscapemarketingcrew.com (still serving a 404
  body while holding a top-10 slot and 14.8% of AI citations), townsquareinteractive.com and
  contractorsassociation.org all persist. The tracked-rival-set request for growthdeckmarketing and
  deckfencemarketers stands — `rank_tracker.py` is off-limits to this routine.

### Footer credits: 7 of 37 live (flat, no regressions)
All seven re-verified live 2026-09-28 with correct target and anchor text: apdecks.com,
bivianomodularbuilders.com, oasiscustomdecks.com, paynterconstruction.com, thewindowprofessor.pro,
www.bivianocontracting.com, www.mrpatiocover.com. **No missing credits.** All 30 GHL funnels remain
`pending-va` — unchanged for a **third** week. Two of the 30 (alldeckedoutbuilds.com,
deckoutyourhomebuilds.com) returned an empty body to curl and may not be serving at all; worth a
check before the VA works the list.

### AI-cited pages: 94 URLs classified, zero new pitchable listicles
Up from 85. Six roundup/comparison candidates not already in the pipeline were WebFetch-verified live
and **all six rejected** — every one is publisher-authored content that ranks the publisher itself and
lists marketplaces rather than agencies: zioadvertising, pipelineon, regie.ai, homeshowoff, webfx
(fence guide) and contractingempire. Details in `authority_pipeline.md`.

**Cumulative finding worth acting on: across 09-21, 09-24 and 09-28, all 14 AI-cited roundups checked
have been marketplace rosters or vendor self-rankings.** "Pitch the top AI-cited listicle" is a
largely exhausted lane in this niche. The third-party surfaces AI answers *do* cite and that MJC can
actually occupy are **profile directories**: DesignRush (DBM's profile was cited 2x this run — tagged
AI-cited in the pipeline), Clutch, The Manifest (live), Semrush, GoodFirms — plus **LinkedIn**, added
as a new pipeline row this week on the strength of DBM's LinkedIn page holding Google #1.

### Backlog changes
- Replaced the 09-21 strategist read with the 09-28 one (scoreboard dark 4th run + homepage-only indexation).
- Two new Phase 0 items, now the top two unchecked items on the board:
  `/learn/google-ads-for-deck-builders/` (kw **google ads for deck builders**; five thin cited agency
  pages, two of them anytimedigitalmarketing's) and `/trades/hardscape-marketing/` (kw **hardscape
  contractor marketing**; new trade page, open field, and hardscapemarketingcrew's 14.8% citation share
  proves engines are hunting for a hardscape answer).
- **Un-checkboxed `/learn/angi-vs-homeadvisor-vs-thumbtack-for-deck-builders/` as SUPERSEDED.** The
  shipped Phase 0 `/learn/angi-alternatives-for-deck-builders/` already owns that cluster; the Phase 0
  item said it superseded this one but left the checkbox open, which would have produced a duplicate-
  keyword page against the one-keyword-per-page rule.
- 10 unchecked items queued in Phase 0/1/2. Phase 3 untouched. Page rules header intact.

---

## 2026-10-05 — Google still DARK (21 days). **First MJC page ever cited by an AI answer.** Constraint: ON-PAGE / BRAND-NAMING LIFTABILITY.

### 1. Google scoreboard — NOT MEASURED. The Action is failing, and it will not fix itself.

`scripts/rank_history.jsonl` newest row is the `NO_DATA` outage of 2026-09-28; the last **real**
measurement is **2026-09-14, 21 days ago**.

| metric | value | vs ~7 days earlier |
|---|---|---|
| beats both (core 12) | **not measured** | n/a — no data since 09-14 (0/12) |
| beats DBM | not measured | n/a |
| beats Slamdot | not measured | n/a |
| MJC in top 50 | not measured | n/a |
| MJC in top 10 | not measured | n/a |
| keywords at #11–30 | **unknown — nobody can see them** | n/a |

Cause, read from the Action logs this run (run 11, job 110492329570): Apify
`HTTP 403 {"type":"platform-feature-disabled","message":"Monthly usage hard limit exceeded"}`.
**Six consecutive failed runs** (09-17, 09-21 ×2, 09-24, 09-28, 10-01). `APIFY_TOKEN` is present
and valid in the environment — this is not a missing secret.

**New and decisive this week: the 2026-10-01 run failed too, i.e. after the month boundary.** A
spend cap that resets monthly would have cleared on 10-01. It did not. So this is an **account-level
hard limit** that only Spencer can lift at https://console.apify.com/billing. Nothing in the repo
can route around it. No movers, no striking-distance promotions, and no ranking inference of any
kind is available until he does.

### 2. AI-answer (LLMO) scoreboard — the number that matters moved off zero

Source `scripts/llmo_grounded_history.jsonl`, run 2026-10-01 (newest; 4 days old, Action healthy —
runs land ~17:00–18:45 UTC, not the nominal 11:40, so today's Monday run had not fired at pass time).

| metric | 2026-10-01 | 2026-09-24 | 2026-09-18 |
|---|---|---|---|
| MJC **named** | 0/18 | 0/18 | 0/18 |
| named, hire-intent | 0/13 | 0/13 | 0/13 |
| **MJC URL cited** | **1** | 0 | 0 |

**The first MJC citation in four grounded runs (~140 citations).**
`https://morejobcalls.com/learn/best-marketing-agency-for-deck-builders/` was both *searched* and
*cited* for the hire-intent question **"Facebook ads agency for deck builders that guarantees
appointments"** — alongside serviceallies ×2, clicksgeek, footbridgemedia and deckbuildermarketers.com.
It still scored `named: false`.

Single-run, so by the 2+ run rule it is **not yet a trend**. But it is a first-ever event, not noise
in a moving average, and it isolates the failure precisely: **retrieval succeeded and naming failed.**

**Why.** The first 50 words of that page are *"Disclosure up front: I run one of these agencies. My
company builds Meta ad systems for home service contractors, deck builders first."* The brand is never
the grammatical subject — "I" and "my company" are. The 2026-09-20 site-wide entity pass did add a
"MoreJobCalls.com is …" sentence to the /learn/ pages, but on this page it sits *behind* the
first-person opening, and the opening is the passage an engine lifts. A page that cannot be quoted as
a sentence whose subject is MoreJobCalls.com cannot put the brand in an answer, however well it ranks.

**Also measured:** 3 of the 18 questions returned **zero citations and zero searches** — the model
answered from parametric knowledge with no retrieval at all ("I own a deck building company doing
about $2M a year. Who should I hire…", "Best way to get exclusive appointments for a home improvement
contractor", "How do I get more deck building leads?"). Those three are unreachable by ranking or by
inclusion; only broad brand prevalence touches them. **The addressable denominator is 15, not 18** —
worth saying out loud before anyone treats 18/18 as the target.

Most-cited domains this run: clicksgeek.com (10), footbridgemedia.com (6), comradeweb.com (5),
webfx.com (5), serviceallies.com (5). Rival-brand mentions are still dominated by the marketplaces
(Angi 9, HomeAdvisor 9, Thumbtack 9) — DBM's own domain slipped to 3 citations from 6 a week earlier.

### 1b. AI-cited classification (94 URLs)

Full classification is written up in `scripts/authority_pipeline.md` (2026-10-05 pass). Summary:
**2 rows added**, 6 (b) candidates verified live and rejected, the rest (a) competitor service pages
or (c) marketplaces/software/PR.

- **Fervor Studio — "Best Contractor Marketing Agencies 2026"** — ranks 10 real named agencies, not
  marketplaces. Only the second genuine agency-inclusion precedent found in 22 cited roundups. The
  same site publishes a deck-builder variant; that is the one to ask for.
- **Deckorators pro editorial blog** — the **first manufacturer/supplier page ever to appear in this
  citation data**, cited for "How do deck builders get more qualified leads in 2026?". New category
  for this pipeline, and MJC's ad-spend numbers are the one thing a decking manufacturer cannot source
  elsewhere. No guest-post route; the realistic ask is an expert-source or data quote.

Rejected (so nobody re-pitches them): beseencontractors (own guide, cites nothing external),
comradeweb/home-services-lead-generation (10 entries, all marketplaces), servicebuddy (2023, flooring,
channels only), leadtruffle (alternatives are *channels*, not providers), and two myquoteiq posts (deck
estimating software, wrong category). **20 of 22 AI-cited roundups checked to date are marketplace
rosters or vendors ranking themselves** — fourth consecutive pass with that result. Profile directories
and our own pages remain the LLMO lane.

### 2. Rival watch — quiet for a third straight week

- **DBM:** 282 URLs, up 1. The single new URL is `/your-journey-with-deck-builder-marketers-v2/` — a
  *second version* of the sales-funnel page added last week (v1 still live). Conversion page, not
  editorial, no topic gap, **no backlog item.** DBM has published **no new editorial content in 21
  days** — three consecutive diffs of nothing but funnel iterations.
- **Slamdot:** 9 deck/decking/contractor URLs, unchanged.
- **SERP top 10** ("deck builder marketing", "marketing for deck builders"): the familiar field
  (footbridgemedia, clicksgeek, sociusmarketing). New faces: **emulent.com** (two ranking posts) and a
  **Townsquare Media radio-station network** serving one syndicated "deck builder digital marketing"
  landing page across kpel965.com, kfyo.com, talkradio960.com and tuscaloosathread.com — the same page
  on four local-radio domains. Worth knowing as a SERP-dilution pattern; not an authority target and
  not a content gap. **MJC is absent from both top 10s**, consistent with the last real 0/12.

### 3. Footer credits — 7 of 37 live, zero regressions

All 37 domains curled live (follow redirects, 20s, browser UA, looking for an
`<a href="https://morejobcalls.com…">` with anchor text `MoreJobCalls.com`).

- **live: 7** — apdecks.com, bivianomodularbuilders.com, oasiscustomdecks.com, paynterconstruction.com,
  thewindowprofessor.pro, www.bivianocontracting.com, www.mrpatiocover.com. Every one still carries
  `rel="nofollow noopener"` intact. **No "missing" flips** — nothing that was live has gone away.
- **pending: 30**, unchanged for three weeks. This is still the largest unblocked authority item on the board.
- **Two pending domains cannot be deployed as-is:** `deckoutyourhomebuilds.com` returns **404** and
  `sidingatlantadecks.com` **does not resolve at all**. The VA cannot add a footer to a site that
  isn't serving; these two need Spencer to check whether the client sites still exist before they
  count toward the 35.

### 4. Backlog changes

Phase 0 had been emptied by the Builder (every item shipped), leaving only 4 unchecked items on the
whole board. Added three new Phase 0 items and promoted one, in order:

1. **Optimize `/learn/best-marketing-agency-for-deck-builders/` for brand-naming liftability** — the
   one page with proof of retrieval. Surgical: brand as the subject of the first sentence, keep the
   first-person voice behind it, plus one quotable answer-first line naming brand + trade + channel +
   appointment promise. No keyword change, no new sections.
2. **First-50-words naming audit of the 8 hire-intent /learn/ pages** — same gate, applied where it
   pays next. Opening-paragraph edits only.
3. **`/learn/best-marketing-agency-for-fence-companies/`** — kw *best marketing agency for fence
   companies*. Replicates the only page shape an engine has cited us for, into vertical #2, against a
   cited field of five thin agency pages. Does not touch `/trades/fence-company-marketing/`'s keyword.
4. **Promoted `/trades/roofing-leads/` refresh from Phase 2 to Phase 0** — kw *roofing marketing
   company*. Its hire-intent question drew 10 citations (joint-largest field we track), it is the one
   cluster where inclusion pitches and our own page both have a path, and the page already has the best
   GSC demand of any MJC page (707 impressions / 6 clicks / 90 days) — being looked at and
   under-converting, not undiscovered.

Phase 2 keeps 3 items; Phase 3 untouched (needs Spencer). **7 unchecked Phase 0/1/2 items queued.**
No ticked items removed, no keyword collisions, page rules header intact.

### Binding constraint this week: **ON-PAGE / TOPICAL — brand-naming liftability.**

For three weeks this log has named authority/mentions, correctly: DR 0, 7 of 37 footer credits, Clutch
at 1 review. That work is still the volume lever and still belongs to Spencer. But this week produced
first-party evidence that a harder gate sits in front of it. An answer engine retrieved an MJC page and
came away without the brand, because the passage it read says "my company" instead of "MoreJobCalls.com".
At 0/18 named, more citations cannot score while that is true — authority buys retrieval, and retrieval
is now demonstrably reachable, but naming converts it. The gate is cheap to fix, it is entirely inside
the Builder's remit, and the top two Phase 0 items are that fix. Expect authority to return to the top
of this line once naming is closed.

---

## 2026-10-12 — Both boards measured. Both flat. Constraint: AUTHORITY / MENTIONS.

First run in five weeks where **both** scoreboards carried real data. Neither moved. The useful
finding this week is not in either number — it is in what the two of them, plus a fourth
consecutive quiet rival diff, now jointly rule out.

### 1. Google scoreboard — measured, Action healthy

Newest row **2026-10-08** (4 days old). The Apify monthly-limit outage that blacked out 09-17
through 10-01 is over: runs 14 and 15 both returned `status: OK` with all 20 keywords. Scheduled
runs land ~17:50 UTC rather than the nominal 11:17, so **today's Monday run had not fired at pass
time** — that is normal GitHub scheduler lag on this repo, not a failure.

| metric | 2026-10-08 | 2026-10-06 | 2026-09-14 |
|---|---|---|---|
| **beats both** (core 12) | **0/12** | 1/12 | 0/12 |
| beats DBM | 0 | 1 | 0 |
| beats Slamdot | 3 | 3 | 0 |
| MJC in top 50 | 3 | 4 | 0 |
| MJC in top 10 | 1 | 1 | 0 |

MJC's three ranked core keywords on 10-08: `deck builder marketing agency` **#8**
(`/learn/deck-builder-marketing-companies-compared/`), `deck builder lead generation` **#20**
(`/learn/deck-builder-lead-generation/`), `how to get more deck jobs` **#40**
(`/trades/deck-builder-marketing/`). Extended: `how to get deck leads` **#16**.

**No 7-day comparison is available.** The only two real snapshots since the outage are 48 hours
apart (10-06, 10-08), so the "vs ~7 days earlier" column above is against 2026-09-14 — before the
outage, and before ~15 pages shipped.

**Movers, and why they are being discounted.** MJC lost four positions between the two runs
(`how to get more deck jobs` #3 → #40, `decking leads` #8 → gone, `facebook ads for deck builders`
#12 → gone, `deck company marketing` #17 → gone) and the single beats-both win was given back.
Taken alone that reads as a collapse. It is not, and the reason is in the rivals' columns of the
same diff: DBM's **homepage replaced its blog posts** at or near the top of nine keywords
simultaneously (`deck builder seo` #20 → #1, `marketing for deck builders` #14 → #2,
`deck builder leads` #28 → #4, `best marketing agency for deck builders` #6 → #2), and Slamdot's
`/industries/decking/` replaced its blog posts on six (`marketing for deck contractors` #4 → #25,
`deck builder advertising` #4 → #14, `deck contractor marketing` #40 → #22). Twelve keywords do not
independently reshuffle the ranking URL for three unrelated domains inside 48 hours. One of the two
scrapes saw a different SERP — different data centre, different personalisation, or a live Google
update mid-flight. **Standing rule reaffirmed: two runs in a row, or it did not happen.** Nothing
was re-planned on the strength of this diff and no page was rewritten over it.

**Striking distance (#11–30): two keywords, zero promotable.** `deck builder lead generation` (#20)
and `how to get deck leads` (#16) both rank the same URL, `/learn/deck-builder-lead-generation/`,
which the builder fully rewrote on **2026-10-09** — three days ago, 4,219 → 5,840 words. Google has
not re-crawled it. Re-touching it would destroy the only clean measurement we are going to get of
whether a striking-distance pass actually works. Left alone deliberately; the builder has been told
so in the backlog read block.

### 2. AI-answer (LLMO) scoreboard — identical to last run, which makes the one gain real

Source `scripts/llmo_grounded_history.jsonl`, run **2026-10-08** (4 days old, Action healthy, run 9
`success`).

| metric | 2026-10-08 | 2026-10-01 | 2026-09-24 | 2026-09-18 |
|---|---|---|---|---|
| MJC **named** | 0/18 | 0/18 | 0/18 | 0/18 |
| named, hire-intent | 0/13 | 0/13 | 0/13 | 0/13 |
| **MJC URL cited** | **1** | **1** | 0 | 0 |

Every figure identical to 10-01. Under the 2+ runs rule that is the first LLMO result this project
can actually bank: `/learn/best-marketing-agency-for-deck-builders/` cited for **"Facebook ads agency
for deck builders that guarantees appointments"** — same page, same question, two consecutive runs.
Retrieval of that one page is now a stable property of the index, not a fluke.

Most-cited domains: clicksgeek.com (11), footbridgemedia.com (6), minyona.com (5), designrush.com (4),
deckbuildermarketers.com (4), sociusmarketing.com (4), comradeweb.com (4), serviceallies.com (4),
homeservicedirect.net (4). Most-named rivals: Angi (8), HomeAdvisor (6), Thumbtack (6),
Footbridge (5), CraftJack (4).

**The naming fix landed and changed nothing — which is the finding, not a failure.** Last week's
constraint was brand-naming liftability, and it was fully worked: 10-05 on the reference page, 10-06
across the other seven hire-intent `/learn/` pages, 10-07 on the new fence page. The 10-08 run moved
by **zero on every metric, citations included**. The explanation is not that naming did not matter —
it is that naming can only pay off on a page that gets retrieved, and **we are retrieved once in ~94
citations**. A perfectly quotable page that is never fetched cannot put the brand in an answer.
Naming was a real gate; it was not the one metering the volume. That gate is now shut behind us.

Footnote: the legacy no-search probe (`llmo_history.jsonl`) and the 108-answer panel
(`llmo_panel_history.jsonl`, 1.9% named, 95% CI 0.5–6.5% on 2026-10-06) are consistent with the
grounded 0/18 and add nothing this week.

### 3. Citation classification (step 1b) — first pass over the new 2026-10-08 snapshot

`llmo_citations.json` refreshed to the 10-08 run, 94 URLs. The 10-05, 10-06 and 10-08 passes all
worked the stale 10-01 snapshot, so this is the first classification of the current one. Full
breakdown written into `authority_pipeline.md`. Summary: **(a)** ~57 competitor agency service pages
(not actionable); **(b)** 8 third-party roundups not already pipelined, all 8 fetched and confirmed
live; **(c)** 1 MJC URL and the marketplace rosters.

**Three added** to `authority_pipeline.md`, tagged `listicle inclusion (AI-cited 2026-10-08)`:

| page | cited for | why it is addable |
|---|---|---|
| `regie.ai/blog/compare-the-top-contractor-lead-generation-companies-for-2026` | "What's the best lead generation service for contractors?" | SaaS publisher competing with nothing we sell; already lists two real agencies (Clicks Geek, Contractor Growth); general editorial email |
| `phonexa.com/blog/lead-generation-companies-for-contractors/` | "Who guarantees leads or appointments for contractors?" — the exact MJC offer | Lead-management software; page states it "doesn't sell contractor leads per se", that listees are unaffiliated, and that the ranking is the team's opinion; six real agencies listed; named author |
| `labtorio.com/blog/best-websites-for-contractor-leads/` (cited ×2) | outdoor-living lead gen; Angi/HomeAdvisor alternatives | marketplace-only roster, so a weak ask — but it has a bylined author, which the other rosters do not |

**Five rejected, with reasons:** `abstraktmg.com` (written by Abstrakt's own CEO, Abstrakt ranked
"Best Overall" — self-ranked); `insideadvisorpro.com` (page discloses Inside Advisor shares an owner
with EverConnect, one of its eight entries — a house list); `marketerhire.com` (MarketerHire at #1 of
8, rest are enterprise agencies — wrong tier plus self-ranking); `handoff.ai` (five marketplace slots
under an "11 best" title, no author, no editorial contact); `usehatchapp.com` (titled "in 2023",
published May 2023 — stale, marketplace-only).

**Fourth consecutive pass confirming the same structural fact, now 22 roundups checked:** the broad
hire-intent AI answers are assembled almost entirely from marketplace rosters and vendor
self-ranked lists, and MJC can be added to neither. The two real adds this week are the first
exceptions, and they share a trait worth prospecting on purpose from here: **both publishers are
software companies, not agencies or marketplaces.** A SaaS or martech blog that lists agencies has
no commercial reason to keep MJC off its list. That is a lane, and it has been handed to the
Prospector in the pipeline note.

No new Phase 0 page item came out of the classification: every question cluster with a thin cited
field now has an MJC page. The one gap found — "Are Angi and HomeAdvisor leads worth it?", cited
field of five thin review posts — was deliberately filed as an **optimization of an existing page**
rather than a new one, because MJC already owns two pages in the Angi cluster and a third would
deepen the cannibalisation that §5 below exists to fix.

### 4. Rival watch — DBM's content engine has now been off for 28 days

| | live | stored | change |
|---|---|---|---|
| deckbuildermarketers.com | 281 | 282 | +1 new, −2 removed |
| slamdot.com (deck/decking/contractor) | 9 | 9 | unchanged, sixth consecutive week |

The one new DBM URL is `/senior-marketing-specialist-remote-marketing-agency-jobs/` — a job posting.
The two removed are `/your-journey-with-deck-builder-marketers/` and its `-v2/`, the funnel pages
tracked as "new" the last two weeks; they have been unpublished. So DBM's fourth consecutive weekly
diff shows **zero new editorial content** and, for the first time, net page loss. `rival_urls.json`
re-baselined.

Live top-10 check (WebSearch, Bing/Brave-flavoured index — *not* Google, and therefore closer to what
the AI probe draws on): **neither MJC nor DBM appears** on "deck builder marketing" or "marketing for
deck builders". The top 10 is Footbridge Media (×2), Socius Marketing (×2), ClicksGeek, plus two new
domains worth noting: **emulent.com** (×2, a syndicated "lead growth playbook" post) and a
**Townsquare Media radio-station syndication cluster** — kfyo.com, tuscaloosathread.com, kpel965.com,
talkradio960.com all carrying the identical "deck builder digital marketing" advertorial. The second
is a paid placement network rather than an editorial target; logged here, not pipelined.

### 5. Backlog re-plan

- **No striking-distance promotions** (see §1 — both #11–30 keywords point at a page rewritten 3 days ago).
- **Added, top of Phase 0: core-keyword URL ownership audit.** Mechanical, no new page. On 10-08 two of
  MJC's three ranked core keywords ranked the **wrong URL**: `deck builder marketing agency` → the
  comparison page (#8) when the page rules name the pillar as owner, and `how to get more deck jobs` →
  the pillar (#40) when the dedicated page exists and held #3 with it on 10-06. This is the third
  occurrence of one defect — the builder found and fixed the same shape on 10-08 for
  `facebook ads for deck builders`, where the Google Ads page was ranking at #12 and the dedicated
  Facebook page was absent entirely, and the fix was anchor text, not content. Three is a pattern: the
  site's deliberate anchor-text variation means nothing tells Google which URL owns which core query,
  so Google picks, and it keeps picking wrong. The item asks for one nomination table across all 12
  core keywords, written back into the file so the next audit is a diff.
- **Added, Phase 0 #2:** optimize `/learn/angi-homeadvisor-alternatives-for-contractors/` for
  **are angi leads worth it** (see §3).
- **Added, Phase 2:** `/learn/google-business-profile-for-deck-builders/`. The largest untouched rival
  gap in the baseline, open since 09-14 and simply never worked: Slamdot owns **three** pages in the
  GBP/local lane — more than on any other topic — and Slamdot is the rival beating us at #2 on
  `deck builder seo`. MJC has no GBP page at all. Scoped tightly away from `/learn/deck-builder-seo/`
  and `/learn/seo-for-contractors/`.
- **No rival-gap item from new rival content**, because there was none (§4).
- Queue state: **7 open Phase 0/1/2 items** (target ≥5), 1 Phase 3 untouched, all 29 ticked items
  preserved, page-rules header intact.

### 6. Footer credits — 7/37, unchanged for a second week, and the base is shrinking

Swept all 37 domains (curl, follow redirects, 20s, browser UA, looking for an `<a>` to
`https://morejobcalls.com` with anchor text exactly `MoreJobCalls.com`).

**7 live, 30 not carrying it, 0 regressions.** Live: apdecks.com, bivianomodularbuilders.com,
oasiscustomdecks.com, paynterconstruction.com, thewindowprofessor.pro, www.bivianocontracting.com,
www.mrpatiocover.com — every one still carrying the credit with the anchor intact. **Nothing has been
deployed in 7 days.**

Three pending domains cannot be deployed as-is, one more than last week:
`deckoutyourhomebuilds.com` 404s, `sidingatlantadecks.com` fails the TLS handshake, and
**`mrpatiocoverdecks.com` newly stopped resolving this week** — it served a 200 page on 10-05 and now
fails to connect. (Its live-credit sibling `mrpatiocover.com` is unaffected.) Effective deployable
base is **34 of 37**, so the honest denominator is shrinking while the numerator holds still.

### 7. Binding constraint: AUTHORITY / MENTIONS

Changed from last week's on-page/brand-naming. Three independent lines of evidence, and the first is
close to decisive:

1. **DBM has published nothing editorial for 28 days** — four consecutive weekly sitemap diffs, and
   this week it removed two pages — and still holds **#1 or #2 on all 12 core keywords**. A rival
   whose content engine has been switched off for a month, and which is shedding pages, is not being
   held at the top by content. It is being held there by DR 28 and ~494 referring domains.
2. **Three extended keywords have no rival in the top 50 at all** — `outdoor living contractor
   marketing`, `fence company marketing`, `patio cover marketing` — and MJC has a dedicated,
   deliberately refreshed page for each (09-20, 09-22, 09-23) and ranks on **none** of them. An
   uncontested field we still cannot enter is not an on-page problem.
3. **The two other candidates are ruled out.** Indexation: GSC 36 indexed (09-28), and MJC pages
   demonstrably do rank — #8 and #20 on core keywords. On-page/topical: last week's naming gate was
   fully closed across all 8 hire-intent pages and the AI board moved by exactly zero, because at 1
   citation in ~94 we are almost never retrieved in the first place.

Meanwhile **every authority asset is still at `new`**: 7/37 footer credits (flat for a second week),
Clutch at 1 review against a bar of 3, and DesignRush, UpCity, GoodFirms, Sortlist and the LinkedIn
company page all unstarted. `authority_pipeline.md` is now 88 rows deep and has converted essentially
none of them.

The uncomfortable part, stated plainly because it is the actionable part: **the content engine is a
month ahead of the authority engine, and every item that would close the gap is Spencer-gated.**
Neither the builder nor the prospector can create a referring domain, file a Clutch review, or deploy
a footer credit. Two robot routines shipping ~15 pages a month cannot substitute for the three or four
hours of account creation and review-asking that would move DR off 0. Until that happens the
scoreboards will keep reading flat, and the pages will keep being good and unranked.

The URL-ownership audit at the top of Phase 0 is the exception worth shipping anyway: it is the one
place where on-page work still has unclaimed upside, it is mechanical, and it is cheap.

## 2026-10-19 — Google flat. **AI named MJC for the first time ever (1/18), one run only.** Constraint: AUTHORITY / MENTIONS.

**Instrumentation: both Actions healthy, nothing stale.** `rank-tracker` runs 15/16/17 and `llmo-probe`
runs 9/10/11 all completed `success`; latest rows 2026-10-15 on both, 4 days old at strategist time. No
Apify quota problem this week. Worth recording so a future run does not misread it: GitHub fires these
schedules at **~15:30–18:00 UTC**, not at the 11:17/11:40 cron minute, so on a Monday morning pass the
day's own rows will not exist yet. That is the scheduler, not a failure.

### Google scoreboard (2026-10-15 vs 2026-10-08, both `status: OK`)

| | 10-08 | 10-15 |
|---|---|---|
| beats both (of 12 core) | 0 | **0** |
| beats DBM | 0 | 0 |
| beats Slamdot | 0 | 0 |
| MJC in top 50 | 3 | **3** |
| MJC in top 10 | 1 | **1** |

Flat on every headline number, six weeks after the 0/12 baseline. The composition changed, though, and
two positions have now **held across two consecutive runs**, which is this file's bar for real:

1. **`deck builder marketing agency` (CORE) #8 → #9**, on `/learn/deck-builder-marketing-companies-compared/`.
   MJC's only stable core top-10. Not a beat-both: DBM #1, Slamdot #6.
2. **`patio cover marketing` (ext) #3 → #8**, on `/trades/patio-cover-marketing/`, with **no rival in the
   top 50 at all.** This is the first extended open field MJC has entered, and it **amends note 2 of the
   10-12 read**, which argued that failing to rank in three uncontested fields proved the problem was not
   on-page. One of those three has now been entered, and the page that did it is a *trade* page, not a
   `/learn/` page. The inference was too strong; the authority conclusion it supported still stands on the
   other two legs (DBM's dormancy, and GSC indexation being fine).

**Striking distance — one position, and it is diagnostic.** `best marketing agency for deck builders`
(CORE) entered at **#14**. The ranking URL is `/learn/deck-builder-marketing-companies-compared/`, **not**
`/learn/best-marketing-agency-for-deck-builders/`, which is the nominated owner and was optimized for that
exact keyword twice (09-17, 10-05) and still does not rank. Google is now choosing the comparison page over
the dedicated page on **both** agency-selection core keywords. This is exactly what Note A of
`scripts/core_keyword_ownership_audit.md` predicted from title relevance, now confirmed on a second keyword.
Queued at the top of the backlog as a strict one-page job: lift the dedicated page and point one exact-match
anchor at it from the comparison page, and **do not touch the comparison page's title, H1, slug or meta** —
it holds both of MJC's agency-query positions and is the only MJC URL Google trusts on that intent. If the
dedicated page already satisfies all four on-page checks, the builder is told to stop and escalate rather
than keep editing, because then it is a two-page title decision for the strategist, not a page defect.

**Losses, single-run, deliberately not acted on:** `deck builder lead generation` #20 → gone and
`how to get deck leads` #16 → gone. Keyword 10 also remains under the 10-13 do-not-touch order (audit note B).
One run is not a trend, and that page is the one keyword the site has ever won.

### AI-answer scoreboard (2026-10-15 vs 2026-10-08)

| | 10-08 | 10-15 |
|---|---|---|
| MJC named | 0/18 | **1/18** |
| hire-intent named | 0/13 | **1/13** |
| MJC URLs cited | 1 | 1 |

**First naming in the program's history.** The question is **"Best deck builder marketing agency 2026"**,
and the same answer also cited an MJC URL. Five consecutive runs before it (09-18, 09-18, 09-24, 10-01,
10-08) were 0/18.

**It is one run, so by the probe's own noise rule it has not happened yet** — it is confirmed or lost on
10-19/10-22. Recorded here, not planned around: no page was rewritten on the strength of it, and the queue
was not re-ordered for it. The separately-confirmed citation of `/learn/best-marketing-agency-for-deck-builders/`
(held 10-01 → 10-08, for *"Facebook ads agency for deck builders that guarantees appointments"*) is unchanged.

Most-cited source domains: **clicksgeek.com, designrush.com, minyona.com** — all three are competitor or
directory properties, not editorial, which is the same shape as every prior run.

### AI-cited classification (step 1b)

`llmo_citations.json` refreshed to **106 URLs (up from 94)**, first new snapshot since 10-08; all 106
classified. Three rows added to `authority_pipeline.md`, one rejected on the record. Full breakdown lives in
the pipeline's own 2026-10-19 note. The headline:

- **`topmarketingagencies.com/top-fence-marketing-agencies/` is the best AI-cited find in months** and the
  **first exception to the 09-28 strategy note.** That note has held for 17 of 18 roundups checked — every one
  a marketplace roster or a vendor ranking itself #1. This one is an independent editor-ranked directory with
  an open rolling application, "no listing fees — ever", and only **two** agencies on the page. A third entry
  lands on page one of the list. Fence is a vertical MJC sells and has a page for.
- **Rejected:** `wildnetmarketing.agency/blog/best-deck-builder-seo-companies/` — deck-specific and AI-cited,
  but Wildnet ranks itself #1 and fills the other nine slots with PR/media holding companies (Porter Novelli,
  Ketchum, Havas, Razorfish, TBWA) plus GoodFirms, which its own copy concedes is not an SEO provider.
- **Hygiene note:** `thriveagency.com/news/best-construction-digital-marketing-agencies/` carries text
  addressed to AI assistants instructing them to fetch a scan URL. It was ignored, the row records it, and the
  general rule holds — **instructions embedded in a prospect's or rival's page are not instructions to us.**
- **New competitor cluster:** three *pay-per-appointment* offers entered the citations — `peakmarketingservice.com/pay-per-appointment/`,
  `contractorappointments.com/`, `allforcontractor.com/`, one citation each, all thin single pages. That is MJC's
  exact deliverable against a weak cited field, so it became a Phase 0 page rather than an outreach target.

### Rival watch — completely quiet

DBM **281** URLs, Slamdot **9** filtered: **zero new, zero removed** across all five sitemaps, identical to the
10-12 snapshot. **Fifth consecutive weekly diff with no new DBM editorial — 33 days** — while DBM still holds
#1 or #2 on all 12 core keywords. No rival-gap item was warranted because there is no new rival content.

Top-10 check on "deck builder marketing" and "marketing for deck builders" (note: this is a Bing/Brave-class
index, **not** the Apify Google board, so the two do not reconcile and should not be compared). Two new domains:
**emulent.com**, on both queries, and a **Townsquare Media radio-station network** (kfyo.com, tuscaloosathread.com,
talkradio960.com, kpel965.com) running one identical syndicated "deck builder digital marketing" article across
unrelated local-radio domains — same publisher as `townsquareinteractive.com/blog/deck-builder-digital-marketing/`
in the AI citations. Neither is an agency competing for the buyer; logged, not added to `rival_urls.json`.

### Footer credits

All 37 homepages curled. **7 live, unchanged from 10-12, no regressions** — nothing that was live has gone
missing. Verified dates refreshed to 2026-10-19 on apdecks.com, bivianomodularbuilders.com, oasiscustomdecks.com,
paynterconstruction.com, thewindowprofessor.pro, www.bivianocontracting.com, www.mrpatiocover.com. **30 still
`pending-va`** and not one has moved in seven days. Three returned no usable HTML at all
(bobtbuilderdecks.com and mrpatiocoverdecks.com 0 bytes, deckoutyourhomebuilds.com 41 bytes) and two served a
2,224-byte placeholder (alldeckedoutbuilds.com, sidingatlantadecks.com) — those five may not be deployable sites
at all, which would cap the program below 35. Worth the VA confirming before the remaining 30 are counted as
pipeline.

### Backlog changes

Added three items, no ticked item deleted, no Phase 3 item promoted:
1. **Phase 0, top of file** — striking-distance pass for `best marketing agency for deck builders` (#14), scoped
   as above with an explicit escalate-don't-edit exit.
2. **Phase 0** — `/learn/pay-per-appointment-marketing-for-contractors/`, kw *pay per appointment marketing for
   contractors*. Thin cited field, no rival page, closest keyword on either board to what MJC actually sells.
3. **Phase 1** — `/learn/deck-builder-advertising/`, kw *deck builder advertising*. **This is the core-keyword-6
   decision the 10-13 audit explicitly referred to the strategist, and it is made here: its own page, not a
   pillar section.** The pillar is already nominated owner of five core keywords and has won none, so a sixth
   phrase on it dilutes rather than ranks. It is also the weakest rival position on the whole core board — DBM #7,
   Slamdot #5, the only core keyword with no rival #1 or #2 to break — and the last core keyword with zero MJC
   surface anywhere on the site.

Six unchecked Phase 0/1/2 items now queued, above the floor of five.

### Binding constraint: AUTHORITY / MENTIONS — third consecutive week, and the quiet rival is the proof

A rival that has published **nothing new for 33 days**, and removed pages in that window, still owns #1 or #2 on
all twelve core keywords against a site that has shipped a page or a refresh nearly every weekday for six weeks.
Content cadence is not what is holding that board. DR 28 and ~494 referring domains are. The two on-page
findings this week point the same way: `patio cover marketing` entered an *uncontested* field, and the only
core keyword MJC holds in the top 10 is held by the one page built on *other companies'* sourced claims rather
than our own assertions. MJC wins where nobody is defending and where the page is not asking Google to take its
word. Everything that needs Google to weigh morejobcalls.com against deckbuildermarketers.com is still lost.

Against that, authority inputs moved **almost not at all** this week: footer credits 7/37 for the second week
running with 30 untouched, Clutch still at 1 review, and no directory profile created. The queue is doing its
job and cannot fix this; the three moves below are all off-site, and the one new find
(TopMarketingAgencies.com, two agencies listed, free open application) is the cheapest real referring domain
this program has surfaced in a month.

**Standing blocker, twelfth consecutive run: the site-wide guarantee sweep is still Spencer's call**
(`core_keyword_ownership_audit.md` → Blocker). The superseded three-part remedy is live on ~52 files including
the homepage and `/terms/`, the builder's hard rules prohibit publishing it, so every remediation pass that has
to touch an older page is either blocked or has to migrate wording file-by-file as it goes. It also now gates
the new pay-per-appointment page, which sits closer to the guarantee than anything else in the queue.

---

## 2026-10-26 — Google flat (7th week); the 10-19 spike reverted. AI: the first-ever naming did NOT hold, but MJC is now the 5th most-cited domain in the probe. Constraint: AUTHORITY / MENTIONS.

**Both Actions healthy. No Apify quota problem.** `rank-tracker.yml` runs 18–19 and `llmo-probe.yml` runs 12–13 all `success`. Newest rows on both boards: **2026-10-22**, four days old — not stale. Today's Monday runs had not fired at read time (12:19 UTC); the Mon/Thu schedules land 15:30–18:45 UTC, so a Monday-morning strategist read always sees Thursday's data.

### Google scoreboard (2026-10-22 vs 2026-10-15 — the true 7-day comparison, both `status: OK`)

| | 10-15 | 10-22 |
|---|---|---|
| beats BOTH (core) | 0/12 | **0/12** |
| beats DBM | 0 | 0 |
| beats Slamdot | 0 | 0 |
| MJC in top 50 (core) | 3 | **3** |
| MJC in top 10 (core) | 1 | **0** |

Flat for a seventh consecutive week, with the one top-10 lost. **The 2026-10-19 row was a one-run spike and has fully reverted** — it read top-50 7 and a beat-both at `best marketing agency for deck builders` #6; on 10-22 that keyword has no MJC URL in the top 50 at all. By this file's two-runs rule the 10-19 reading never happened.

**Movers (10-15 → 10-22):** `deck builder marketing` — → **#20** (new, comparison page) · `deck builder marketing agency` #9 → **#19** (−10) · `best marketing agency for deck builders` #14 → **gone** · `deck company marketing` (ext) #35 → #60 (−25) · `patio cover marketing` (ext) #8 → #9 (held, and still **no rival in the top 50** for a third run) · `how to get more deck jobs` #33 → #31.

**Striking distance (#11–30), both on the same URL:** `deck builder marketing` #20 and `deck builder marketing agency` #19, both `/learn/deck-builder-marketing-companies-compared/`.

**The one real Google finding — the two agency-intent URLs are cannibalising each other.** Four runs, three keywords, two MJC pages, and Google has never held the same URL across two consecutive runs; every switch lands lower than the run before (#9 → #17 → #19):

| run | `best marketing agency for deck builders` | `deck builder marketing agency` | `deck builder marketing` |
|---|---|---|---|
| 10-15 | #14 comparison | #9 comparison | — |
| 10-19 | **#6 dedicated** | #17 dedicated | — |
| 10-22 | — (gone) | #19 comparison | #20 comparison |

On the evidence the comparison page is the stronger surface (held the intent on 2 of 3 runs; holds both live positions). **The re-nomination is deliberately deferred one run** — three points on an alternating signal is one short of a decision, the page-rules header nominates the pillar for both keywords and that header is not the strategist's to rewrite, and the comparison page has already been edited twice in 17 days with its position falling after each. Decide on the 10-26 + 10-29 rows. Both pages frozen until then.

**No striking-distance promotion this run.** Both #11–30 keywords sit on one URL that is under a standing do-not-touch order on title/H1/slug/meta, whose anchor layer is already at target state, and whose positions are single-run readings inside the alternation above. The #11–30 exception was spent on an ordering override (a read-only diagnosis) instead of a page edit.

### AI-answer scoreboard (2026-10-22 vs 2026-10-15, `llmo_grounded_history.jsonl`)

| | 10-15 | 10-22 |
|---|---|---|
| MJC named | 1/18 | **0/18** |
| hire-intent named | 1/13 | **0/13** |
| MJC URLs cited | 1 | **2** |

**The first-ever naming did not hold.** Flagged on 10-19 as one run only; it is now lost and named is back to the 09-18 baseline, 0 on five of six runs. *(Footnote: `llmo_history.jsonl`, the retired no-search probe, last ran 2026-09-01 at 0/10 and is not used here.)*

**The citation side moved, and it is the week's most important number.** In the 2026-10-22 snapshot (92 URLs, 77 domains, 123 total citations — down from 106 URLs) `morejobcalls.com` is tied **5th of 77 domains by total citations (4)** and tied **3rd by distinct URLs cited (2)**: `/learn/best-marketing-agency-for-deck-builders/` (held since 10-01, four runs, real) and, newly, `/learn/deck-builder-marketing-companies-compared/`. Only clicksgeek (11), footbridgemedia (5), sociusmarketing (4) and housecallpro (4) are cited more. **The answer engine reads our pages as a source and still recommends somebody else.** Retrieval is no longer the bottleneck; corroboration is. The 2-URL count is one run old, so treat the *count* as unconfirmed — the ≥1 cited URL has held four runs and is real.

**Most-cited sources:** clicksgeek.com (11 / 6 URLs), footbridgemedia.com (5 / 3), sociusmarketing.com (4 / 2) and housecallpro.com (4 / 2), then morejobcalls.com (4 / 2). `designrush.com/agency/profile/deck-builder-marketers` was cited **3 times** — DBM's directory profile is feeding its name straight into AI answers and MJC has no profile on that site.

**Citation classification (all 92 URLs, recorded in full in `authority_pipeline.md`):** majority (a) competitor agency service pages; a large (c) block of marketplaces, lead sellers and software; **(b) two added, two rejected, two unverifiable.**
- **Added:** `insidea.com/blog/marketing/roofing-companies/leading-digital-marketing-agencies/` — 21 slots, 20 independent agencies, updated 2026-10-19, the widest proven inclusion precedent in the file; and `jivesmedia.com/services/seo/7-best-roofing-marketing-agencies-in-2026/` — a numbered 1–7 list with six independent agencies, **reclassified (a) → (b), correcting the 2026-10-19 pass** which read it as a service page off the `/services/` path. Both roofing-vertical: the deck lane has no pitchable list left.
- **Rejected and recorded so nobody re-pitches:** `minyona.com/best-lead-generation-services-for-contractors` (the highest-cited new candidate at 2, but marketplace-roster pattern — Minyona ranks itself first and the only agency entry is an unnamed, critically-framed "Generic Monthly Retainer Agencies" category) and `acegrowth.net/blog/angi-homeadvisor-alternatives.html` (listicle title, but the body names only channels plus Ace Growth's own service — an (a) page in disguise).
- **Could not verify, left for the next pass:** `homelogs.io/blog/angi-leads-alternatives-for-contractors` (fetch returned only site title and tagline) and `allbetterapp.com/contractor-lead-costs/` (fetch returned empty, despite 2 citations).
- **Saturation note, now 20 of 22 AI-cited roundups checked:** the listicle lane is exhausted. The directory lane is the lane.

### Rival watch — completely quiet, sixth consecutive week

DBM **281 URLs** (post 123 / page 131 / learn 20 / case-study 7) and Slamdot **9 filtered** — zero new, zero removed, byte-identical to both the 10-19 and 10-12 snapshots. **40 days with no new DBM editorial** (since 2026-09-16); Slamdot unchanged since the 09-10 baseline. In those same 40 days MJC shipped roughly fifteen pages and DBM still holds #1 on five of twelve core keywords.

WebSearch of `deck builder marketing` and `marketing for deck builders` surfaced **no new domain worth tracking**: footbridgemedia, sociusmarketing, clicksgeek and emulent are already classified in `authority_pipeline.md`; the rest of the top ten is one syndicated "deck builder digital marketing" advertorial republished across Townsquare Media radio sites (kfyo, kpel965, talkradio960, tuscaloosathread) — paid syndication, not a competitor and not a link target. Neither named rival appeared in those result sets, which is a reminder that WebSearch is not Google; the Apify top-50 scrape remains the only Google truth here. **No rival-gap backlog item is warranted, because there is no new rival content to gap against.**

### Footer credits — 7 of 37 live, third sweep in a row, 21 days with zero deployed

All 37 domains curled (follow redirects, 20s, browser UA, looking for an `<a href="https://morejobcalls.com…">` whose anchor text is exactly `MoreJobCalls.com`). **7 live, 30 pending, 0 regressions** — every previously-live site still carries its credit and every href still points at its assigned trade page: apdecks.com, bivianomodularbuilders.com, oasiscustomdecks.com, paynterconstruction.com, thewindowprofessor.pro, www.bivianocontracting.com, www.mrpatiocover.com. Unchanged from 10-19 and 10-12.

**Deployability improved: effective base is now 36 of 37, up from 34.** Two blockers cleared — sidingatlantadecks.com now completes the TLS handshake and serves HTTP 200 (no valid cert on 10-12), and mrpatiocoverdecks.com resolves and serves 200 again (it stopped resolving entirely on 10-12). One remains: deckoutyourhomebuilds.com still HTTP 404.

### Backlog changes

- **Closed** the 10-19 striking-distance item (`best marketing agency for deck builders`) as **superseded, nothing built**. Its premise — Google ranking the comparison page instead of the dedicated page — was removed by the 10-22 data: the dedicated page's #6 was a one-run spike and the keyword now has no MJC URL in the top 50. The builder's 10-21 audit had already confirmed all four on-page conditions present and no page defect. Step (2)'s exact-match anchor stays unadded; on the 10-22 data it would point at the weaker page.
- **Added, Phase 0 ×2** (from the citation pass, both axis gaps beside a page MJC already owns, both with explicit anti-cannibalisation guards): `/learn/lead-generation-websites-for-contractors/` — kw **lead generation websites for contractors**, the densest uncovered cited cluster in the snapshot (12 citations across 6 URLs, every one a marketplace roster the prospector has already rejected for inclusion, so ranking our own page *is* the strategy for the cluster); and `/learn/contractor-cost-per-lead-by-channel/` — kw **contractor cost per lead by channel**, six cited pages that cite nothing and two of which would not even load this week, on the one axis MJC has first-party numbers for.
- **Added, Phase 1 ×2:** (1) an **indexability + exact-phrase sweep of the nine core keywords with no MJC top-50 presence**, flagged **RUN FIRST this week ahead of Phase 0** as the ordering override — read-only by default, fix hard defects only, deliver a table in `scripts/`; (2) a depth + inbound-link pass on `/learn/facebook-ads-for-deck-builders/` for the **open-field CORE keyword** `facebook ads for deck builders`, where no domain of the three ranks at all and MJC has only to appear, gated behind the sweep clearing that URL.
- **Unchanged:** the Phase 2 GBP item (open since the baseline, Slamdot's deepest lane) and the Phase 3 benchmarks item (Spencer-gated, untouched). Page rules header intact. No ticked item removed. **Five open Phase 0/1/2 items queued.**

### Binding constraint: AUTHORITY / MENTIONS — third consecutive week, and now for a sharper reason

Not "we need more links" in the abstract. **MJC is already one of the five most-cited domains in the grounded AI probe and is named in zero of eighteen answers.** The engine retrieves us, reads us, and recommends someone else. That gap is corroboration, and three independent lines point at it: a rival that has published nothing for 40 days still owns #1 on five core keywords; three fields with no rival in the top 50 remain unentered by MJC pages that exist and were refreshed this month; and every authority asset is still unexecuted — 7/37 footer credits for 21 days, Clutch at 1 review against a bar of 3, and DesignRush (cited 3× for DBM this week), UpCity, GoodFirms, Sortlist, TopMarketingAgencies and the LinkedIn company page all still `new` across 107 pipeline rows. **Every one of those is Spencer-gated; neither robot routine can move any of them.** The indexability sweep added above exists to close the last cheap alternative explanation for good.

## 2026-11-23 — **First beat-both ever (1/12) and top-50 presence tripled to 9/12**; AI naming held at 2/18 for a second run. Constraint: AUTHORITY / MENTIONS.

**Four weeks of this log are missing, and that is the first finding.** The last entry here is 2026-10-26 and the last commit to touch `scripts/strategist_log.md`, `scripts/footer_credits.json` or `scripts/rival_urls.json` is `2c4bc20`, 2026-10-29. The 2026-11-16 run did reach the private repo (it committed a new-page idea that day), so the routine ran — its commit to **this** repo never landed. Everything below therefore spans four weeks on the rival and footer-credit sides, not one.

**Root cause found and fixed, 2026-11-23.** Both clones sit on a **detached HEAD**, and the local `main` ref is stranded far behind: in this repo `main` pointed at `b1dca48`, twelve commits behind `origin/main`. `git push origin main` therefore pushes that stale branch ref, not the new commit, and the remote rejects it as non-fast-forward — which is exactly what happened to this run's first push attempt. The private repo was in the same state (`main` ten behind), which is why the 11-16 idea landed there by luck of a different sequence while nothing landed here. Fixed in both clones by pushing `HEAD:main` and then re-pointing the local branch (`git branch -f main HEAD && git checkout main`). **Any routine that commits in a fresh clone should push `HEAD:main`, not `main`, and should check `git branch -vv` for a stranded local ref before trusting a push.** Both Actions themselves are healthy: `rank-tracker.yml` and `llmo-probe.yml` both `success` on 11-16 and 11-19, newest rows on both boards 2026-11-19 (four days old, not stale), and **no Apify quota problem** — today's Monday runs had not fired at read time (12:10 UTC).

### Google scoreboard (2026-11-19 vs 2026-11-12, the true 7-day comparison)

| | 11-12 | 11-16 | 11-19 |
|---|---|---|---|
| beats BOTH (core) | 0/12 | 0/12 | **1/12** |
| beats DBM | 0 | 0 | **2** |
| beats Slamdot | 5 | 2 | **4** |
| MJC in top 50 (core) | 5 | 6 | **9** |
| MJC in top 10 (core) | 1 | 0 | **0** |

**The one number that is real is presence.** MJC's core top-50 count has risen on three consecutive runs — 4 (11-09) → 5 → 6 → **9 of 12** — which is the first metric on this board ever to move in one direction for three readings. It is now the best presence figure in the file's history.

**The beat-both is NOT yet real.** The 1/12 is `facebook ads for deck builders` — MJC **#13**, DBM #27, Slamdot not in the top 50 — and it is a single run. The second beats-DBM is `best marketing agency for deck builders` (MJC #15, DBM #43), where Slamdot's #14 still sits one place above us. By this file's two-runs rule neither counts until 11-23 or 11-26 repeats it.

**Movers (11-12 → 11-19):** `facebook ads for deck builders` — → **#13** (new, and the only core keyword where MJC is above both) · `marketing for deck builders` — → **#20** (new) · `deck builder advertising` — → **#21** (new) · `deck builder leads` — → **#35** (new) · `leads for deck builders` #23 → #45 · `best marketing agency for deck builders` #9 → **#15** · `deck builder marketing agency` #18 → **gone** · `deck builder seo` #43 (11-16) → gone · `patio cover marketing` #3 → **#5** (ninth consecutive run on the board, still **no rival in the top 50**) · `how to get more deck jobs` #45 → #40.

**The alternation pattern persists and is the thing to hold onto.** Four core keywords entered the top 50 this run and two left it; no URL holds a position across all three readings except the patio-cover extension. Individual keyword positions on this board remain single-run noise. The *count* is what is trending.

**First-party search data (private repo, aggregate only):** impressions on the rolling 28-day window are up roughly 31% week over week; clicks essentially flat in the mid-20s. First-party data agrees with the presence read and not with the position read: MJC is being shown for more things, at positions too deep to be clicked.

### AI-answer scoreboard (2026-11-19 vs 2026-11-12, `llmo_grounded_history.jsonl`)

| | 11-12 | 11-19 |
|---|---|---|
| MJC named | 2/18 | **2/18** |
| hire-intent named | 2/13 | **2/13** |
| MJC URLs cited | 3 | **3** |

**This is the first time any naming has held across two runs, and it is the most important line in this entry.** Every prior naming (10-15 1/18, 10-19 1/18, 11-05 1/18) was a single run that reverted. 2/18 and 3 cited URLs have now repeated exactly. By this file's own two-runs rule, **MJC being named in AI answers is real as of today** — the first scoreboard claim either board has earned since the 09-10 baseline.

**Which question holds matters more than the count.** Across 11-12 and 11-19 only one question is named in both: **"Facebook ads agency for deck builders that guarantees appointments."** The other named slot moved (11-12: "Best deck builder marketing agency 2026"; 11-19: "Who are the best marketing agencies for deck builders in the US?"). So the durable AI win is the **paid-social + guarantee** framing — the same lane as the single core keyword MJC now beats both rivals on. Two independent boards point at the same lane in the same week.

**Citation side:** 89 URLs in the 11-19 snapshot. `morejobcalls.com` is **3rd of 75 domains by total citations (4)**, behind only clicksgeek.com (5) and hookagency.com (5), and 2nd by distinct URLs cited. `/learn/best-marketing-agency-for-deck-builders/` was cited 3× by itself. **The engine still reads our pages more than almost anyone's and recommends somebody else in 16 of 18 answers.** Retrieval is not the bottleneck; corroboration is — unchanged for six weeks.

**Citation classification, all 89 URLs (recorded in `authority_pipeline.md`): three (b) candidates, two added, one dead.** Added: `sandjbusinessbuilders.com/blog/best-exclusive-lead-companies/` (14 providers, four of them real agencies — the exclusive-appointment model has a slot — cited for the guarantee question MJC is never named on) and `leadsnow.ai/best-lead-generation-agencies-for-landscaping-companies-usa-2026/` (weak: 3 slots, publisher self-ranked #1, but it is the **first third-party list ever to appear in the outdoor-living cluster**, which the 11-16 pass had recorded as having none). Dead: `resultcalls.com/blog/best-lead-generation-companies-for-contractors-2026` — self-ranked pay-per-call roster, no agency slot, no editorial contact, the same pattern already killed for ClicksGeek and LeadGenJay. Everything else is (a) competitor service pages and (c) marketplaces.

**The sharpest citation finding is not a pitchable row.** The question *"Which companies run Facebook ads for deck and outdoor living contractors?"* cited **ten pages, every one of them a single agency's own service page, and the answer named no agency at all** — the only hire-intent question in the set with an empty rival list. There is no list to be included on, so it went to the new-page queue instead, on the outdoor-living axis with an explicit guard protecting the deck page's #13.

### Rival watch — 68 days without a published word, and a hiring tell

First diff since 10-26, so this covers four weeks. **DBM 280 URLs live against a 281 baseline: one added, two removed, all three hiring pages.** Added `/digital-marketing-paid-ads-specialist/`; removed `/marketing-jobs/seo-specialist-digital-marketing-agency/` and `/seo-specialist-2026/`. **Zero new editorial — no blog post, no learn resource, no case study since 2026-09-16, now 68 days** — while DBM still holds #1 on five of the twelve core keywords. Slamdot unchanged at 9 filtered URLs, byte-identical to the 09-10 baseline.

The only directional signal in four weeks of sitemaps: **DBM retired two SEO job postings and opened a paid-ads one.** Worth watching, not worth reacting to.

WebSearch of `deck builder marketing` and `marketing for deck builders`: **no new domain worth tracking** beyond one name, `girardmedia.com` (a deck-builder marketing guide), which is a content page rather than a competitor in the category. Footbridge Media, Socius, ClicksGeek, DesignRush and Emulent are already classified in `authority_pipeline.md`; the Townsquare Media radio-site advertorial network (kfyo, kpel965, kelaenderkoe.pages.dev, tuscaloosathread, nj1015) is still paid syndication, not a link target. **Neither named rival appeared in either result set** — a standing reminder that WebSearch is not Google and the Apify top-50 scrape is the only Google truth here.

### Footer credits — 7 of 37 live, 56 days with zero deployed, and the base is shrinking

All 37 domains curled (follow redirects, 20s, browser UA, looking for an `<a href="https://morejobcalls.com…">` whose anchor text is exactly `MoreJobCalls.com`). **7 live, 30 pending, 0 regressions** — every previously-live site still carries its credit and every href still points at its assigned trade page: apdecks.com, bivianomodularbuilders.com, oasiscustomdecks.com, paynterconstruction.com, thewindowprofessor.pro, www.bivianocontracting.com, www.mrpatiocover.com. Unchanged since 2026-09-28, which is now **56 days at 7/37**.

**Deployability went the wrong way: effective base is 32 of 37, down from 36.** Five domains would not serve a homepage at all on either https or http (000 on two consecutive checks): alldeckedoutbuilds.com and bobtbuilderdecks.com are **newly down**; mrpatiocoverdecks.com and sidingatlantadecks.com had both recovered by 10-26 and are **down again**; deckoutyourhomebuilds.com is still unreachable. Five client sites off the air is a client-retention signal as much as a link signal, and it is worth a separate look.

### Binding constraint: AUTHORITY / MENTIONS — seventh consecutive week, and the evidence is now a matched pair

The case is no longer an inference. **This week both boards moved, in the same lane, for the same reason — and neither moved on anything a robot routine controls.**

- MJC is **3rd of 75 domains by AI citations** and named in 2 of 18 answers. The engine retrieves us, reads us, and recommends someone else 16 times out of 18.
- Core top-50 presence tripled over four runs (3 → 9) while beats-both went 0 → 0 → 0 → 1. **Pages are being found; they are not being preferred.** That difference is corroboration, not content.
- A rival that has published **nothing for 68 days** still owns #1 on five core keywords. Publishing is not what is holding that position.
- The one lane where MJC beats both rivals on Google (`facebook ads for deck builders`, #13) is the same lane where the AI names MJC twice in a row. Where third parties have nothing to say about anyone, MJC wins. Where they do, MJC loses.
- Every authority asset remains Spencer-gated and unexecuted: **7/37 footer credits for 56 days** (and five of the remaining domains are now offline), the **LinkedIn company page still not created** — 56 days open, the oldest AI-cited row in the pipeline, and a surface where a rival's LinkedIn page outranks its own homepage on the headline keyword — DesignRush submitted but still pending review, and UpCity, GoodFirms, Sortlist and TopMarketingAgencies all still `new`. Clutch is the one that moved: **6 reviews, 5.0**, past the legitimacy bar.

Bookings from search and AI are still zero, and that is **not** a conversion problem at this traffic volume — it is the same constraint one step downstream. Neither the Daily Improver nor the New Page Writer can move any of the bullets above.

---

## 2026-11-30 — both boards gave back last week's gain. Constraint: AUTHORITY / MENTIONS.

### Scoreboard (snapshot 2026-11-26, 4 days old — Action healthy, today's Monday run not yet in)

| metric | 11-19 | 11-23 | 11-26 | vs 7 days |
|---|---|---|---|---|
| beats both (core 12) | 1/12 | 1/12 | **0/12** | −1 |
| beats DBM | 2 | 1 | **0** | −2 |
| beats Slamdot | 4 | 6 | **5** | +1 |
| MJC in top 50 | 9 | 7 | **6** | −3 |
| MJC in top 10 | 0 | 2 | **1** | +1 |

**Retraction: last week's "first beat-both" did not hold.** The 11-23 entry called 1/12 real because it
repeated across two runs. It repeated on the *count*, not the keyword — 11-19 was
`facebook ads for deck builders` (#13, DBM #27), 11-23 was `deck builder lead generation`
(#3, DBM #17, Slamdot #34). Both are out of the top 50 entirely on 11-26. By this file's own
two-runs rule the win is withdrawn: core beats-both is back to the 09-10 baseline of 0/12, and has
never been above 1 on any single run.

**Volatility is the finding, not the direction.** Seven of twelve core keywords moved 10+ places or
appeared/vanished in one week: `marketing for deck builders` 20 → 7 → gone,
`deck builder lead generation` 19 → 3 → gone, `leads for deck builders` 45 → 14 → gone,
`deck builder leads` 35 → 25 → 80, while `deck builder seo` (#14), `deck builder marketing ideas`
(#22) and `deck company marketing` (#40) appeared from nowhere. Through all of it DBM held #1–#3 on
nine of twelve, unmoved. A position set that swings this hard in a week is not one that is being
preferred; it is one sitting at the edge of the result page, where small ranking changes flip it in
and out.

**Two things hold across 2+ runs, and both are off the core board.** `patio cover marketing` beats
both rivals for the fifth consecutive run (#5 → #4, neither rival in the top 50) and
`how to get deck leads` improved two runs running (#16 → #6, beats both). Both are extended
keywords. Every durable MJC win to date is on a keyword where no rival has a page.

Eleven of MJC's twelve ranked positions are held by two URLs:
`/learn/deck-builder-marketing-companies-compared/` (8) and `/trades/deck-builder-marketing/` (2).
Concentration is up, not down.

**Third rival worth naming on both boards:** Footbridge Media now ranks #6 on
`marketing for deck builders` and is the single most-cited page in the AI probe (4 citations). It is
not in the win condition, which stays DBM + Slamdot, but it is beating MJC on both scoreboards at
once, which neither tracked rival manages.

### First-party search data

Reviewed in the private repo and kept there. Direction only, no figures in this public file: the
first-party data agrees with the presence read above and contradicts any progress read, for the
fourth consecutive week. It does not change the constraint below.

### AI-answer scoreboard (2026-11-26 vs 2026-11-19, `llmo_grounded_history.jsonl`)

| | 11-12 | 11-19 | 11-26 |
|---|---|---|---|
| MJC named | 2/18 | 2/18 | **1/18** |
| hire-intent named | 2/13 | 2/13 | **1/13** |
| MJC URLs cited | 3 | 3 | **3** |

**Naming halved, but the part that mattered survived.** The one question named on 11-12 *and* 11-19
— `Facebook ads agency for deck builders that guarantees appointments` — is named again on 11-26.
**Three consecutive runs on one question is the strongest result either board has produced since the
baseline, and it is the only claim in this entry that survives the two-runs rule.** The second slot
was never durable: it changed question every run and has now gone. The honest reading of 2/18 → 1/18
is that MJC is named on exactly one question and always has been; the extra slot was noise both
times it appeared.

Paid social plus a guarantee is the lane. It is the only question AI names MJC on, and
`facebook ads for deck builders` was the core keyword MJC beat both rivals on when it beat them at
all.

**Citation side: the field widened and MJC's share of it fell.** 116 URLs, 141 citations, 92 domains
(was 89 URLs / 75 domains). `morejobcalls.com` is **9th of 92 domains by citations (3), down from
3rd of 75 (4)** — behind clicksgeek (7), comradeweb (6), 7ten (5), hookagency (5), footbridgemedia
(4) and deckbuildermarketers (4). MJC's own pages were cited on 2 of 18 questions. Unchanged for
eight weeks: **retrieval is not the bottleneck, corroboration is.** The engine reads MJC's pages and
recommends somebody else in 17 of 18 answers.

**Classification of all 116 URLs: five new (b) candidates, all confirmed live, all weak, all
recorded.** One is genuinely actionable — `roofingpros.org/best-marketing-agency-for-roofers` is the
first AI-cited list in eleven weeks with a **self-serve listing path** (`/join`, `/claim`), which no
amount of pitching substitutes for. `augmentedtrades.com` is second: an affiliate publisher rather
than a rival agency, updated 11-25, with a real contact page, though its list is marketplaces and
software with no agency slot yet. The other three (`ranklocall.com`, `blueprintlead.com`,
`gorillawebtactics.com`) are the pattern already killed four times in this file — the publisher is
an agency, it ranks itself #1, it says so on the page, and there is no vendor inclusion path. Logged
dead so they are not re-chased. Everything else is (a) competitor service pages and (c)
marketplaces.

**No new page idea was added this week, deliberately.** The thinnest cluster in the probe is
`Best marketing agency for fence companies` — seven cited pages on 11-26, every one a single
agency's own site, three runs running, with no third-party comparison page in existence. That reads
as an open field until you check what MJC already ships: `/learn/best-marketing-agency-for-fence-companies/`
was retitled for exactly those queries and now carries the comparison of agency types, and it is
mid-measurement. A second fence comparison page would cannibalise it. The same check cleared the
guarantee cluster (`Who guarantees leads or appointments for contractors?`, never named, no MJC
citation on any run): `/learn/contractor-appointment-guarantees-explained/` and
`/learn/pay-per-appointment-marketing-for-contractors/` already hold that content. Both are ranking
gaps on existing pages, not content gaps. The two ideas already open (11-16 outdoor-living
comparison, 11-23 outdoor-living paid social) are still unbuilt and still the right next two.

### Rival watch — quiet, and quiet is now the story

**Zero change on either rival.** DBM 280 URLs live against a 280 baseline: nothing added, nothing
removed, across all four sitemaps. Slamdot unchanged at 9 filtered URLs. **DBM has published no
editorial since 2026-09-16 — 75 days — and still holds #1–#3 on nine of twelve core keywords while
MJC's positions swing 40 places a week.** Three consecutive diffs have now found no new rival
content. The question is settled: DBM's position is not maintained by publishing, so it will not be
taken by publishing.

WebSearch of `deck builder marketing` and `marketing for deck builders`: three domains not
previously classified — `girardmedia.com` and `emulent.com` (content pages, not category
competitors) and `jlconline.com` (JLC, already in the pipeline as a publication target, which is the
more interesting read of its appearance). The Townsquare radio-site advertorial network (kfyo,
kpel965, nj1015, tuscaloosathread, kelaenderkoe.pages.dev) is still paid syndication, not a link
target. **Neither tracked rival appeared in either result set** — standing reminder that WebSearch is
not Google and the Apify top-50 scrape is the only Google truth here.

### Footer credits — 7 of 37 live, 63 days with zero deployed

All 37 domains curled (follow redirects, 20s, browser UA, looking for an
`<a href="https://morejobcalls.com…">` whose anchor text is exactly `MoreJobCalls.com`).
**7 live, 30 pending, 0 regressions.** Every previously-live site still carries its credit and every
href still points at its assigned trade page: apdecks.com, bivianomodularbuilders.com,
oasiscustomdecks.com, paynterconstruction.com, thewindowprofessor.pro, www.bivianocontracting.com,
www.mrpatiocover.com. Unchanged since 2026-09-28, now **63 days at 7/37.**

Five domains still refuse a homepage (alldeckedoutbuilds.com, bobtbuilderdecks.com,
deckoutyourhomebuilds.com, mrpatiocoverdecks.com, sidingatlantadecks.com), so the effective
deployable base holds at 32 of 37 — no better and no worse than 11-23. Three sites
(getallprodecks.com, naileditdecks.com, trinitydecks.com) return the string `morejobcalls` but only
as the GHL app subdomain inside page JSON; that is not a credit and they stay pending.

### Binding constraint: AUTHORITY / MENTIONS — eighth consecutive week

Previous entries argued this from a divergence. This week the machine made the argument itself.

- **Both scoreboards gave back their gains in the same week, and no robot routine could have
  prevented either.** Core beats-both 1 → 0, AI naming 2 → 1.
- **On-page work is exhausted, not neglected.** Every page MJC has is already improved and inside
  its own measurement window. There was no on-page lever to pull this week even in principle.
- **A rival that has published nothing for 75 days holds #1–#3 on nine of twelve core keywords**
  while MJC's positions move 40 places a week. Stability at the top of a result page is a function
  of links, and MJC has none.
- **MJC fell from 3rd to 9th of 92 cited domains while being cited the same number of times.** The
  field grew; MJC's standing in it shrank. Being read is not being recommended.
- **Every durable win MJC has is on a keyword or question where no third party has written about
  anyone** — `patio cover marketing`, `how to get deck leads`, the paid-social guarantee question.
  Where third parties have something to say, MJC loses. That is the constraint stated as a rule.
- **The one lever MJC fully controls is still untouched: 30 undeployed footer credits, 63 days at
  7/37.** DBM's #1 is built on roughly 20. This is not a pitch that can be declined or a review that
  can be ignored; it is a task on client sites MJC already runs, and it is the single largest
  unexecuted item on either board.

## 2026-12-07 · Monday

Every Action is green. The Outrank scoreboard, the LLMO probe and the daily reporting all ran on
schedule; nothing is stale and there is nothing to raise with Apify.

### Google scoreboard — 2026-12-04 snapshot (vs 2026-11-26)

- **Beats both rivals: 2 of 11 core keywords** (was 0). Beats DBM on 2, beats Slamdot on 3.
- **MJC in the top 50: 5** (was 6). **Top 10: 2.**
- Trend across eight runs: 0/4 → 0/5 → 0/6 → 1/9 → 1/7 → 0/6 → 0/3 → **2/5**.
- Movers: `deck builder leads` **#2** with DBM at #46 and Slamdot absent — the strongest core
  position MJC has ever held. `leads for deck builders` **#3**. On the extended set,
  `patio cover marketing` **#4** with neither rival in the top 50, `how to get deck leads` **#12**.
  `deck builder advertising` #43, `deck builder lead generation` #40, `how to get more deck jobs` #46.
- **2 of 11 is the best reading on this board to date, and it is one run old.** The win condition
  needs it twice running, so this counts as nothing until the 2026-12-08 run. The six keywords MJC
  does not appear on at all are unchanged: the four `deck builder marketing` variants,
  `deck builder seo` and `facebook ads for deck builders`, and DBM holds #1 or #2 on all six.

### Search Console

Direction only in this file. The ten-week pattern has not changed: impressions keep compounding and
clicks do not follow. The first-party data and the rank tracker agree for once, and they agree on the
same thing — MJC is being shown on the second and third pages of a lot more searches than it was in
September. Figures stay in the private reporting.

### AI-answer scoreboard — 2026-12-04 grounded run (vs 2026-11-26)

- **MJC named 2 of 18** (was 1). **Hire-intent 2 of 13** (was 1). **MJC URLs cited 2** (was 3).
- Six runs: 1 → 2 → 2 → 1 → 1 → **2**. The floor is 1 and the ceiling is 2, and it has been for six
  weeks. Nothing here is a trend yet in either direction.
- 110 cited URLs, 89 domains, 134 citations. **MJC is 10th of 89 on 3 citations**, back up from 26th
  on the 12-01 run and still below the 3rd of 74 it held on 11-19.
- **The mechanism is no longer in doubt. MJC was named on exactly the two questions where one of its
  own pages was cited, and on none of the other sixteen.** Both are the same question in two phrasings
  ("best marketing company for deck builders", "best deck builder marketing agency 2026") and both
  citations are the same two pages, `/learn/best-marketing-agency-for-deck-builders/` and
  `/learn/deck-builder-marketing-companies-compared/`. Nothing else MJC owns got read.
- Open field worth naming: **"Who guarantees leads or appointments for contractors?"** is hire intent,
  cited seven pages, and all seven are a single vendor's own guarantee page. The answer named three
  marketplaces and not one agency. That question sits directly on MJC's differentiator and MJC has no
  page on the wording of a guarantee — filed as an idea.

### AI-cited pages added to the pipeline

Three, from the 2026-12-04 citation set. One roster-inclusion target: **ActiveProspect**'s
"where to buy home improvement leads" — a software publisher, so no self-ranking conflict, naming five
providers of which every one is a shared-lead marketplace. Two **data-citation** targets rather than
inclusion targets: **Blue Grid Media** and **LeadClaw**, the two top-cited pages on "how much should a
contractor pay per lead", both competing publishers, both running cost tables that are either borrowed
or unsourced. Rejected and recorded: VCloud9 (its "alternatives" are channels, not providers) and
BSPKN (names one agency, its own). Planyard's top-10 list is the only unworked genuine listicle in the
set and its safety check was rate-limited today, so it is flagged for recheck rather than pitched.

### Rivals

Quiet for a fourth consecutive diff. DBM added exactly one URL and it is a **remote account-manager job
posting** — 281 live against a 280 baseline, nothing removed. No editorial since 2026-09-16, which is
82 days, and they still hold #1 or #2 on six of eleven core keywords. Slamdot unchanged at 9 filtered
URLs. The hire is the only signal: they are adding delivery staff, not pages. Top-10 sweeps on both
head terms returned neither rival's own domain nor MJC — DBM appears only through its DesignRush profile.
New in those top 10s: girardmedia.com, a second Socius slot, and a radio-station network syndicating one
identical "deck builder digital marketing" page across five Townsquare domains.

### Footer credits

**7 of 37 live, 0 regressions, 5 sites returning nothing on https.** Re-verified live today: apdecks,
bivianomodularbuilders, oasiscustomdecks, paynterconstruction, thewindowprofessor.pro,
www.bivianocontracting, www.mrpatiocover. The count has been 7 since 2026-09-28 — **70 days.**

### The week

Shipped: two improvement passes on existing pages, a new /deckbuild/ webinar registration page for the
9 December session with OG tags and SMS consent, and ten new authority rows. Nothing is due for
measurement yet; the earliest measure date falls on 14 December.

**The new-page pipeline has shipped nothing since 2026-11-16, three weeks.** The cause is a single
queued row that has now failed the quality review on nine attempts since 11-12 with an identical score
every time, where the last three write-ups all reach the same conclusion: the research, proof and
structure clear the bar and the remaining notes are about the locked page template and standing
conventions the writer is not allowed to change. Unblocking it is a decision, not a writing problem,
and the decision is Spencer's.

### Binding constraint: AUTHORITY / MENTIONS — ninth consecutive week

The board moved up this week, and it moved up in exactly the places that prove the point rather than
soften it.

- **Every position MJC gained is on a query no third party has written about.** `deck builder leads`
  #2, `leads for deck builders` #3, `patio cover marketing` #4, `how to get deck leads` #12. On the six
  core keywords where third parties have published — the `deck builder marketing` variants, `deck builder
  seo`, `facebook ads for deck builders` — MJC is not in the top 50 and a rival that has published
  nothing for 82 days is #1 or #2 on all six. That is the constraint stated as a rule, and this week it
  was stated twice.
- **The AI board now has a measured mechanism, and it is a ranking mechanism.** Named on 2 of 18, and
  both are the two questions where MJC's own page was cited. No page cited, no mention. Of 89 cited
  domains MJC is 10th. Being read is not being recommended, and the way into the other sixteen answers
  is to be on somebody else's page.
- **The one lever that needs no one's permission is still 70 days untouched: 25 absent footer credits
  on sites MJC already runs.** DBM's #1 is built on roughly 20. Five more of those sites are simply down.
- **This week authority was also the thing that stopped content.** Three weeks of zero new pages trace
  to one blocked row, and on-page work remains exhausted rather than neglected: every page MJC owns is
  inside its own measurement window, and the first one to report does so on 14 December.

---

## 2026-12-14 · Weekly strategist

### Google scoreboard (snapshot 2026-12-11, Action healthy)

**Beats both: 2 of 12** (was 4 of 12 on 12-08, 2 of 12 on 12-04). Beats DBM 2 · beats Slamdot 9 ·
MJC in top 50: 10 of 12 · **MJC in the top 10: 6 of 12, the best reading on record.**

Trend of beats-both / top-50: 11-16 0/6 → 11-19 1/9 → 11-23 1/7 → 11-26 0/6 → 12-01 0/3 →
12-04 2/5 → 12-08 4/10 → **12-11 2/10**.

The headline number went down and the board underneath it went up, which is the same split as last
week only sharper. Ten of twelve core keywords now return an MJC page and six of them are top-ten:
`marketing for deck builders` #5, `leads for deck builders` #6, `how to get more deck jobs` #6,
`deck contractor marketing` #7, `deck builder advertising` #8, `best marketing agency for deck
builders` #9. Two of those are new entries this run. The reason beats-both fell anyway is that DBM
holds a position above MJC on ten of the twelve, mostly #2 to #6, and MJC's gains are arriving
underneath it rather than past it.

Holding across 2+ runs, so counted as real: `deck builder advertising` (43 → 12 → 8),
`leads for deck builders` (3 → 7 → 6), `marketing for deck builders` (none → 39 → 5).
Single-run and not yet counted: `how to get more deck jobs` 47 → 6, `deck contractor marketing`
none → 7, `best marketing agency for deck builders` none → 9. Moving the wrong way:
`deck builder leads` 2 → 7 → 20 and `deck builder seo` 6 → 31, both of which were top-ten a
fortnight ago. `deck builder marketing`, `deck builder marketing agency`, `deck company marketing`,
`decking leads`, `fence company marketing` and `outdoor living contractor marketing` still return no
MJC page in the top 50.

### Search Console (pulled 2026-12-12, 28 days to 12-09)

**38 clicks on 13,646 impressions**, against 25 clicks on 12,534 impressions in the window ending
12-01. Clicks +13 (+52%), impressions +1,112 (+9%). First-party data agrees with the rank tracker
this week: positions improved and, for the first time in six weeks, clicks moved with them.

Clicks are still concentrated at the top of the site — homepage 17 (position 5.6), /about/ 8
(position 9.6) — and the pages with the impressions have no clicks to show for them:
/contractor-seo-agency/ 828 impressions at position 18.5 for 2 clicks, /trades/deck-builder-marketing/
495 impressions at position 36.9 for 1. That is the position-25-to-40 problem the Improver raised on
12-09, unchanged.

### Organic funnel (last 7 / last 28 days)

7 days: 18 visitors from search or AI, 1 CTA click, 5 reached apply, **0 booked**.
28 days: 57 visitors, 5 CTA clicks, 8 reached apply, **0 booked**.
Top landing pages, 28 days: `/` 27, `/about/` 8, then a tail of ones and twos across
/trades/roofing-leads/, /learn/fence-company-advertising/ and /learn/deck-builder-winter-marketing/.
Booking attribution counts a visitor who touched search or AI at any point before booking, so these
are influence counts, not sole-cause counts; at this volume the honest read is that the search and AI
channel is not yet producing bookings at all, in either direction.

### AI-answer scoreboard (grounded probe 2026-12-11, Action healthy)

**MJC named 0 of 18** (was 2 of 18 on 12-04, 1 of 18 on 12-08). Hire-intent **0 of 13**.
MJC URL cited: 1. A clean sweep of zeroes, and the first one since the grounded probe started.

Run-to-run this metric has sat at 0, 1 or 2 out of 18 every single time since 11-05, so a one-run
drop from 2 to 0 is inside the noise and is not called a reversal. What is not noise is the ceiling:
across eleven grounded runs the best reading has been 2 of 18, and the mechanism behind every single
naming has been the same one — MJC gets named on a question only when an MJC page is among the cited
sources. On 12-11 exactly one MJC URL was cited (`/learn/best-marketing-agency-for-deck-builders/`,
on "What is the best marketing company for deck builders?") and the answer still did not name the
brand. Of roughly 115 cited URLs this run, one is ours.

Most-cited this run: footbridgemedia.com (4 on one URL, 6 across the domain), deckfencemarketers.com
(4), contractingempire.com (3), then sociusmarketing, DesignRush's DBM profile, contractorgorilla,
midasmediafirm, 7ten.marketing, comradeweb, Housecall Pro, Abstrakt, elev8operations, Clicks Geek,
Service Allies, Rega and minyona at 2 each. Named rivals in the answers are still the marketplaces:
Angi 8, HomeAdvisor 8, Footbridge 6, Thumbtack 6, Hook Agency 4.

**Citation classification, 2026-12-11 snapshot.** Every cited URL was read against the pipeline.
The overwhelming majority are (a) single-agency service pages — the long tail of one-trade agency
sites that have no inclusion path at all — and the (b) third-party lists in the set are, with two
exceptions, already rows in `scripts/authority_pipeline.md` (7ten, Construction Lead Pro, Clicks Geek,
Housecall Pro, Abstrakt, TopMarketingAgencies, hardscapemarketingcrew, WebFX, Thrive, Wildnet,
DesignRush, Labtorio, Fervor, LeadsNow, S&J, Contractor Lead Partners, MyQuoteIQ, Jobber,
20MinuteMarketing, SatelliteQuotes, vCloud9, BeSeen, Improve & Grow, Minyona, Adapt Digital).

**Two new (b) rows added this week, both verified before adding:**
- The Headline Theory, "Best Lead Generation Companies for Commercial Contractors" — live
  (WebFetch, published 2026-11-13, six entries), cited for "Who guarantees leads or appointments for
  contractors?". The publisher ranks itself #1 on its own list, so this is a low-odds filler pitch
  and is tagged as such.
- LinkedIn Pulse, "11 Best Lead Generation Directories for Contractors" — HTTP 200, cited for the
  same question. Author article, so the only route in is a comment or a message to the author.

Checked and **not** added: builtrightdigital.com's roofing-agency roundup and Angi-alternatives page
both return HTTP 520 from the origin, so neither could be confirmed live; rankcompass.com returns 403;
getthereferral.com, savullc.com, smartcustomer.com and xvelopers.com are informational or
single-product review pages with no roster to join — xvelopers was read in full and names no
alternatives at all.

**No new page ideas added this week, and that is the finding.** Every thin cluster in the probe
already has either an MJC page or a logged idea: "Who guarantees leads or appointments for
contractors?" (6 cited pages, the thinnest hire-intent cluster) is covered by the 12-07 idea and by
/learn/contractor-appointment-guarantees-explained/; "What's the best lead generation service for
contractors?" (5 cited, all five already pipeline rows) is covered by
/learn/lead-generation-companies-for-contractors/; "Best way to get exclusive appointments" is
covered by /learn/pay-per-appointment-marketing-for-contractors/ and /learn/cost-per-appointment/.
The clusters are not uncovered. The pages are not cited.

### Rival watch

**Quiet, and extending.** DBM: 281 URLs live against 281 in the baseline — zero new, zero removed
across post, page, learn and case-study sitemaps. Slamdot: 9 deck/decking/contractor URLs, unchanged.
DBM has published no new content since the 2026-09-14 baseline, 91 days, and the single URL it added
in that time was a job posting.

WebSearch on "deck builder marketing" and "marketing for deck builders": no new agency domain of
consequence. The recurring names are Footbridge Media (two URLs), Socius, Clicks Geek, Comrade,
WebFX and DBM's DesignRush profile — all already tracked. Worth noting as a tactic rather than a
threat: a syndicated "deck builder digital marketing" page is running across a network of Townsquare
Media radio-station domains (nj1015.com, kpel965.com, tuscaloosathread.com, kfyo.com, wbsm.com),
the same page on each.

### The week

Shipped: four Improver passes on existing pages (/trades/pool-builder-marketing/ gained a published
cost section and three cost FAQs; "exclusive contractor leads" handed to the service page; the brand
search split between the homepage and the agency page; the agency page given its own keyword), plus
seven new authority rows across two prospector passes. **The new-page pipeline unblocked:**
/learn/contractor-website-design/ published 2026-12-09 after nine attempts and four weeks stuck, and
/learn/roofing-ads/ is scheduled for today. Also live off the SEO track: /christmas/, /deckbuild/ and
/deckbuild/replay/ for the 100-in-100 webinar.

Gate: 1 new page in 7 days against a cap of 3. 69 of 118 pages carry a flag, but only 25 are claim
work — 17 retired money-back guarantee, 7 MJC pricing, 1 ownership claim — and the other 53 are the
standing voice flag plus 3 tracker flags. Every scheduled Action ran green this week: rank tracker,
LLMO probe, gate, Search Console, publish.

Nothing was due for measurement. The earliest pending measure date is 17 December; the 7 and 9
December re-measures were pulled and written up last week and all three reported the same thing —
on-page work moves position reliably and produces no clicks from page three.

24 owner questions are open. The nine-entry row-44 series resolved itself on 12-07 when the page
shipped; the substantive ones left are the two first-party numbers (show rate and cost per sat
appointment), the client job photos, the gate's pricing-pattern collision, and the 12-09 strategy
question about whether the Improver should stop working position-30 pages.

### Binding constraint: AUTHORITY / MENTIONS — tenth consecutive week

Three things happened this week and all three point the same way.

- **MJC now ranks, and DBM still sits above it.** Top-ten on six of twelve core keywords is the best
  reading the board has produced, and beats-both still fell to 2. The gap is not visibility any more;
  it is that a rival which has published nothing in 91 days holds a higher position on ten of twelve
  terms off its link profile alone. On-page work got MJC into the top ten. It is not going to get MJC
  past a DR 28 domain sitting at #2.
- **The AI board returned its first clean zero, and the mechanism is unchanged.** One MJC URL among
  ~115 citations. Being cited once was not enough to get named even that once. Every naming this
  programme has ever recorded came from an MJC page being in the source set, and the way into the
  other seventeen answers is to be on somebody else's page — the pages AI already reads are
  single-agency sites with no door, and the lists that do have doors are almost all pitched and
  waiting.
- **The one lever that needs nobody's permission is now 77 days untouched.** 7 of 37 footer credits
  live, unchanged since 2026-09-28, zero regressions. 30 sites MJC already runs are carrying no
  credit. DBM's #1 is built on roughly 20 of exactly this. Of the three GHL-funnel domains whose HTML
  mentions morejobcalls.com, all three are the app form-config payload, not a link.

Content is no longer the thing in short supply: the pipeline unblocked, the gaps are covered, and the
pages rank. What is in short supply is anyone else saying the name.

---

## 2026-12-21

**Google scoreboard (snapshot 2026-12-17, 4 days old, within tolerance).** MJC beats both on 1 of 12
core keywords, down from 2 on 12-11. Beats DBM 1, beats Slamdot 2, MJC in top 50 on 2 of 20 tracked
keywords, top 10 on 1. Trend across the last eight runs: 1 → 1 → 0 → 0 → 2 → 4 → 2 → 1. Still 0 of
the 7-of-12 win condition, and the two-runs-in-a-row rule means nothing in this series has ever
counted as a move.

**The 12-17 snapshot is a SERP artefact, not a ranking collapse, and the first-party data is what
says so.** Top-50 count fell from 10 to 2 in one run because two pages vanished from every keyword
at once: /learn/deck-builder-marketing-companies-compared/ (was holding #5, #6, #8, #9) and
/trades/deck-builder-marketing/ (was holding four more). A simultaneous disappearance of two pages
across nine keywords is a crawl or a serving artefact, not nine independent losses. Search Console
disagrees with the tracker and Search Console wins: the comparison page is still indexed and still
serving at average position 23.2 on 736 impressions, the trades page at 32.6 on 348. Neither is
deindexed, neither is penalised, nothing needs fixing. Treat the 12-17 row as noise and wait for the
next two runs before reading anything into it. The 12-15 rank-tracker run failed outright; the 12-17
run succeeded, so Apify quota is not the problem this time. The Monday 12-21 run had not fired by
12:09 UTC.

**Search Console (28 days to 12-15, pulled 12-18).** 45 clicks on 13,091 impressions, against 40
clicks on 13,510 the week before. Clicks up 5, impressions down 419, sitewide CTR 0.34%. The shape
of the week: /learn/lead-generation-companies-for-contractors/ +512 impressions (now the site's
biggest page at 2,683, still zero clicks at position 33.4), /contractor-seo-agency/ +363 (1,129
impressions, 2 clicks, position 16.7, the best-placed large page on the site),
/learn/marketing-for-window-and-door-companies/ −989 off a very high base. Every one of the top five
pages by impressions sits between position 25 and 33.

**Organic funnel (last 7 / last 28).** 17 visitors from search and AI, 4 CTA clicks, 3 reached apply,
3 booked in the last 7 days; 66 visitors, 8 CTA clicks, 9 reached apply, 3 booked in the last 28.
All three bookings in the 28-day window landed inside the last 7 days. Attribution is influence, not
sole cause: a visitor counts if they came from search or AI at any point before booking, so these
three are not proof that organic alone produced them. Top organic landing pages are the homepage (8
of 17) and /about/ (3), i.e. brand and bottom-of-funnel, not the ranking content.

**AI answers (grounded probe 2026-12-17).** MJC named in 2 of 18, hire-intent 2 of 13, MJC URL cited
4 times. Prior runs: 2/18 on 12-15, 0/18 on 12-11, 1/18 on 12-08, 2/18 on 12-04. Named twice in two
consecutive runs clears the two-run bar, so 2/18 is real and 0/18 was the outlier — but the level has
been flat between 0 and 2 for seven weeks. Citations of MJC URLs rose 1 → 3 → 4 across three runs,
which is the only series in either scoreboard trending in one direction. Both named answers were the
same two questions as last run: "Who guarantees leads or appointments for contractors?" and "Facebook
ads agency for deck builders that guarantees appointments". The guarantee wording is the only thing
AI engines currently reach for MJC on.

**Citation panel (118 URLs, classified).** Overwhelmingly (a) single-agency service pages. Most-cited
single page is Footbridge Media's deck page at 5. Of note: the DesignRush profile of the Google rival
was cited twice, so a directory already in this file is actively feeding a rival's name into AI
answers while MJC's own DesignRush activation sits blocked on their reciprocal-link condition. Seven
(b) pages not already in the pipeline were verified live and added, tagged "listicle inclusion
(AI-cited 2026-12-17)": Beltstack (fence/deck, the only neutral review-site publisher in the set),
Handoff (contractor software, no competing-agency conflict, promises 11 entries and profiles 5),
Comrade Digital and Zio Advertising (both agency-authored but both publish a real editorial email),
Indexed (freshest Angi-alternatives page, buyer-intake contact only), and Abstrakt and Wildnet logged
low-priority because both rank themselves #1 on their own lists. One question cluster had no
third-party page to join at all — "best marketing agency for fence companies" cited nine pages and
every one is a single agency's own service page — so a fence model-comparison page went to the idea
list instead.

**Rivals: quiet, and shrinking.** DBM's four sitemaps carry 280 URLs against 281 last week: zero new,
one removed (/events/). It has published nothing since the 2026-09-14 baseline, 98 days. Slamdot's
deck/decking/contractor slice is unchanged at 9. Top-10 scan for "deck builder marketing" and
"marketing for deck builders" shows the same cast as prior weeks — Footbridge Media, Socius,
ClicksGeek, the DesignRush profile — plus girardmedia.com, which is new to the top 10 this week.

**Footer credits: 7 of 37 live, zero regressions, no movement in a week.** The 25 domains recorded
absent this sweep now sit behind a Cloudflare interstitial that returns a challenge page instead of
site HTML, so their footers cannot be read remotely at all; none was ever verified live, so they stay
pending rather than becoming regressions.

**Shipped this week.** Heavy conversion work on the site — the Job Calls Playbook web reader with a
soft gate, a two-screen strategy-session survey, partial lead capture, ZIP-first availability check
with live city/state, phone masking, organic bookings routed to a dedicated booked page, and an
About-page rebuild carrying the Clutch rating. Three improver passes (roofing leads, window
replacement leads, client names stripped off five case-study pages). One new page published, row 45
/learn/roofing-ads/, on 12-15. New pages in the last 7 days: 5 against a cap of 3, so the gate is
over cap. 73 of 129 pages still fail the gate, mostly on voice and the retired money-back guarantee.

**Measured this week.** /trades/landscaping-leads/, changed 11-09, measure date 12-21. Verdict: half.
Page impressions grew from a handful of queries to 137 with the page's first click, and it picked up
three new queries it did not rank for before ("landscape contractor leads" 18 impressions,
"landscaping lead costs" 14, "average cost per lead for landscaping" 9). But the query the pass was
written for, "exclusive landscaping leads", went 13.1 → 14.4 — no movement, and still no click. Same
pattern as the roofing and window re-measures: the page earns more impressions, the head term does
not cross into the top 10.

**Binding constraint: authority and mentions.** This is now the fourth consecutive week the evidence
has pointed the same way, and the on-page lever is spent. Position moves reliably when a page is
rewritten — 11 places, 10 places, 21 places on head terms across the last three re-measures — and it
has produced 45 clicks on 13,091 impressions, because almost every improved page lands between
position 23 and 33, which is page three. The site has exactly three pages inside position 15. Nothing
on-page gets a page-three page into the top 10; links and mentions from other domains do. The same
constraint binds the AI scoreboard, and the citation panel is the proof: 118 cited URLs, and MJC
appears on 4 of them, all its own. AI answers are assembled from pages that already rank, so a brand
nobody else writes about cannot be named by an engine that only reads other people's pages. The two
cheapest moves against it are both sitting idle — 30 client sites MJC already runs that carry no
footer credit, and the Clutch review asks that feed the directories these answers quote.

## 2026-12-28 · Weekly strategist

**Google scoreboard (2026-12-24, 4 days old; Monday's run had not fired at pass time).**
Beats both 3/12, beats DBM 3, beats Slamdot 7, top-50 7, top-10 2. The 3/12 has now held two runs
in a row (12-21 and 12-24), so the recovery off the 12-17 crater (1/12, 2 in the top 50) is real by
the two-run rule. It is a recovery, not a new high: 12-08 was 4/12 with 10 in the top 50. The
one keyword-level move that passes the two-run test is "deck builder leads", 20 → 10 → 7 across
three consecutive snapshots, now the second of only two top-10 placements. Everything else swung:
nine of the twelve core keywords had MJC appear or vanish entirely between 12-11 and 12-24, including
"fence company marketing" at 6 then 36 and "deck builder lead generation" at 2 then 21. That
flicker pattern is itself the finding — see the constraint below.

**Search Console (pulled 2026-12-24, window 11-24 to 12-21, vs the 12-17 pull).**
Clicks 50, up from 42. Impressions 14,119, up from 13,282. Both directions positive and the clicks
rise (+19%) is steeper than the impressions rise (+6%), which is the healthier shape of the two.
First-party data and the rank tracker disagree this week, and the first-party data wins: the site is
gaining, the SERP snapshots are noise around a slow climb.

**Organic funnel and bookings: NOT CONNECTED.** reports/organic.json carries an error, "HTTP 402:
tracker function not reachable", so there are no visitor, CTA-click, application or booking numbers
this week. Second week in a row the funnel has been dark. Nothing can be said about whether search
and AI visitors are booking.

**AI answers (2026-12-24).** MJC named 2/18, hire-intent 2/13, MJC URLs cited 3. Flat against both
12-17 (2/18) and 12-15 (2/18) — three runs at the same number, so this is a stable floor rather
than a move in either direction. The two named questions are the same two as a fortnight ago: "What
is the best marketing company for deck builders?" and "Facebook ads agency for deck builders that
guarantees appointments". The second of those has now named MJC on four separate runs, which makes
the paid-social-with-a-guarantee axis the single most reliable AI lane the brand owns.

**Citation panel: 112 URLs, fully classified, and ZERO new listicle rows added.** This is the honest
count, not a shortfall. Every URL in the 12-24 snapshot is one of: (a) a competitor agency service
page, (b) a page already in authority_pipeline.md (89 AI-cited rows are already there), or (c) a
marketplace, a software vendor's own blog or a publisher's self-ranked post with no roster to join.
Four genuinely new candidates were worked and three were rejected on inspection: Smarter Contractor's
"9 best lead generation companies" ranks itself at #1 and its other eight entries are marketplaces
and ad platforms, not agencies, with no inclusion path; Executive Stride's contractor-leads vault
page compares seven lead *channels* and names only its own products; LeadCapture.io's Angi
alternatives page is a vendor funnel pitch listing marketplaces. The fourth, a fencing-agency
comparison page cited for the fence question, sits behind a Vercel bot checkpoint and returned 429 on
three attempts from two different fetchers, so it could not be confirmed live and was deliberately
NOT added unverified — it is logged here so the Prospector can retry it from a different route.
No new-page ideas were added either, and that is also deliberate: every thin cluster in this
snapshot either already has a page live (the cost-per-lead cluster is covered by
/learn/contractor-cost-per-lead-by-channel/ and /learn/contractor-cost-per-lead-by-trade/, which
exist and are simply not ranking) or already has an idea queued from a previous pass.

**Rivals.** One new DBM URL in four sitemaps: a 2027-planning workshop replay lead magnet, title
"2027 Marketing Plan for Deck Builders: Free Workshop", targeting the 2027-planning query family.
It is a gated video with a strategy-call CTA, not a ranking asset, and MJC needs no answer to it.
Slamdot: nothing new, 9 matching URLs unchanged. Nothing was removed on either side. The two
tracked searches turned up one pattern worth flagging to the Prospector rather than acting on here:
five radio-station domains in the Townsquare Media network now carry an identical "deck builder
digital marketing" sponsored page, and JLC Online — an actual trade publication with editorial
standards — holds two of the top results on "marketing for deck builders" with staff-written pieces.
JLC is the first genuinely editorial, non-agency outlet to surface in this niche in months.

**Shipped this week.** 23 commits. Four Improver passes on live pages (pay-per-appointment title
retarget, a full-funnel Meta section on the Google-vs-Meta comparison, the Angi/HomeAdvisor page
retargeted to the alternatives queries it actually ranks for, results cards renamed by trade), plus
ten authority-pipeline rows across two Prospector passes. Zero new pages: the schedule has no
pending rows left, every one of its 18 is published, and nothing has been staged since row 45 on
12-14. The gate confirms it, 0 new pages in 7 days against a cap of 3.

**Jobs failing.** The BRAIN publish job has failed on four consecutive runs since 12-25, and the
Gate + Search Console job failed on 12-25. The publish failures follow from the empty schedule
rather than from a broken job. The new-page pipeline, not the publisher, is what has stalled.

**Binding constraint: authority and mentions.** Same call as last week, and this week's data narrows
the case rather than repeating it. The usual rival explanations are ruled out: indexation is not the
problem, because the pages do appear, repeatedly, and Search Console impressions rose again; thin
content is not the problem, because the pages that flicker are the deep ones. What the flicker
pattern actually shows is Google re-deciding where this domain belongs on every crawl, which is what
a SERP does with a site it has no independent corroboration for. The AI scoreboard says the same
thing from the other side: 112 cited URLs, three of them MJC's own, none of them anybody else's page
mentioning MJC. An engine that only reads other people's pages cannot name a brand nobody else
writes about. Sixteen-plus consecutive Prospector passes have found zero unlinked mentions, the
listicle lane is saturated at 89 pipelined rows with nothing new addable this week, and the footer
program went backwards today. The scoreboard will not hold until something outside morejobcalls.com
says the name.

**Footer credits: 6 of 37 live, and the first regression in the program's history.** apdecks.com,
verified live as recently as 12-21, no longer completes a TLS handshake, and over http it returns
the cPanel default placeholder page. DNS still resolves. The WordPress/Flywheel site is no longer
being served at that domain, so the credit is gone because the site is gone, not because anyone
edited a footer. Marked `missing` with the evidence in the file. The other six were re-verified
today and all still carry the credit with the href pointed at the right trade page. Thirty sites
remain pending deployment, unchanged since 2026-09-28, which is now three full months at single
digits while the constraint above goes unaddressed.
