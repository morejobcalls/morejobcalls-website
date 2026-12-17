# A/B testing on morejobcalls.com

No third-party tool. `assets/ab.js` (loaded synchronously in the homepage `<head>`, right after the Meta pixel) assigns each visitor a sticky arm, swaps the copy before paint, and tags Clarity, the Meta pixel and the survey submission.

## How it works
- Config lives at the top of `assets/ab.js` (`CONFIG.experiments`). `variants[0]` is always **control**.
- Assignment sticks per browser: `localStorage` + 90-day first-party cookie `mjc_ab` (JSON `{experiment: variant}`).
- Control markup stays in the HTML, so no-JS visitors and crawlers (bot user agents are skipped) always see control.
- `window.MJC_AB` = `{experiment: variant}` for the current visitor; `<html data-ab_<id>="<variant>">` is set too.
- Kill switches: `CONFIG.enabled: false` (everything off, everyone sees control) or `enabled: false` on one experiment.
- `holdout: N` keeps N% of visitors out of a test (they see control and are not tagged). `weights: [0, 100]` sends everyone to one arm.

## Add a test
1. Add an entry: `{ id: 'cta_text', enabled: true, variants: ['a', 'b'], weights: [50, 50], holdout: 0 }`.
2. Mark up the page, either way:
   - **Show/hide blocks:** put `data-ab="cta_text:a"` on the control element and `data-ab="cta_text:b"` on the variant. The non-matching arm is hidden with CSS before paint. Use this for blocks, not for a second `<h1>`.
   - **Text swap (headlines, SEO-sensitive copy):** put `data-ab-slot="cta_text"` on the real element (control content inside), then right after it `<template data-ab="cta_text:b">variant HTML</template>` and `<script>window.mjcAbApply&&mjcAbApply()</script>`. Only one element exists in the DOM; crawlers read control.
3. Any page that runs a test needs `<script src="/assets/ab.js"></script>` in `<head>` after the pixel snippet.
4. Change the experiment `id` (e.g. `hero_h1_v2`) when you start a new round, so old assignments don't carry over.

## Force a variant (QA)
- `https://morejobcalls.com/?ab_hero_h1=b` shows B and keeps it for that browser. `?ab_hero_h1=a` back to control, `?ab_hero_h1=reset` re-rolls.
- Forced visits are tagged `ab_qa=forced` in Clarity and `forced: yes` on the Meta event, so filter them out of results.

## Read results
- **Clarity** (project wpznuz610a): Filters > Custom tags > `ab_hero_h1` = `a` or `b`. Compare sessions, scroll depth and the existing `survey_step` tag (how far each arm gets in the survey). Exclude `ab_qa = forced`.
- **Meta Events Manager:** custom event `ABExposure` with params `experiment`, `variant` (once per browser session per test). Useful for building audiences per arm; not a conversion metric.
- **GHL:** every survey submission (assets/survey.js) now carries `ab_variants`, e.g. `{"hero_h1":"b"}`. **To see it in the CRM, map `ab_variants` to a contact custom field in the inbound-webhook workflow** (one-time, the field is ignored until mapped). Then count submissions, booked calls and closes per arm.

## Call a winner
- Wait for **at least ~100 survey submissions per arm or 2 full weeks, whichever comes later** (covers weekday/weekend swings).
- Judge on submissions per visitor first, then booked-call rate from GHL. A headline that gets more form fills but worse-fit applicants is not a winner.
- Winner: make it the control markup in the HTML, delete the template/script, set the experiment `enabled: false` (or remove it). Log the result and date here.

## Log
- 2026-12-17 `hero_h1` built (goes live when merged to main): A = "Exclusive Sales Appointments. Booked on Your Calendar. Guaranteed." vs B = "Do you know where next month's deck jobs are coming from? We do." 50/50.
