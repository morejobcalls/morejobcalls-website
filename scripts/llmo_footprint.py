#!/usr/bin/env python3
"""
LLMO footprint probe: the three prompt families the panel does NOT cover.

The panel (llmo_panel.py) measures DISCOVERY: is MoreJobCalls named when a buyer asks
"who should I hire". A buyer asks AI three more kinds of question before signing, and
each one can lose the deal after discovery was won:

  modifier    discovery with a filter: affordable / top-rated / fast / guaranteed /
              no-contract / per-trade. Different filter = different answer list.
  comparison  "MoreJobCalls vs <rival>", "alternatives to <rival>", "who should I avoid".
  trust       "is MoreJobCalls legit", reviews, complaints, guarantee, price, who runs it,
              old brand names, how to contact. The last questions before the signature.

For trust + comparison the score is not "named" (the prompt names us). It is:
  knows      the AI found real information (did not say "I couldn't find / can't verify")
  stale      the answer repeats a fact we retired (old guarantee, old name, old counts)
  negative   the answer carries complaint / scam / warning language about MJC
  sources    which domains the AI read to judge us (= the pages to fix or get onto)

Raw answers go to scripts/llmo_footprint_raw/ (gitignored: read them, don't publish them).
The committed history holds rates and source domains only.

    python3 scripts/llmo_footprint.py                    # all families, 2 runs each
    python3 scripts/llmo_footprint.py --family trust --runs 1 --dry
    python3 scripts/llmo_footprint.py --trend

Prompts are STABLE: add new ones at the end of a family, never edit (breaks the trend).
"""
import argparse
import concurrent.futures as cf
import datetime as dt
import json
import pathlib
import re
import sys

sys.path.insert(0, str(pathlib.Path(__file__).parent))
from llmo_panel import BRAND, ENGINES, RIVALS, Skip, dom, wilson  # noqa: E402

HERE = pathlib.Path(__file__).parent
HIST = HERE / "llmo_footprint_history.jsonl"
LATEST = HERE / "llmo_footprint_latest.json"
RAW = HERE / "llmo_footprint_raw"

FAMILIES = {
    "modifier": [
        "Affordable marketing company for deck builders",
        "What's the lowest-cost way for a deck builder to get exclusive leads?",
        "Top-rated deck builder marketing agency with real client reviews",
        "Which contractor lead generation companies have the best reviews on Clutch?",
        "I need deck jobs on the calendar this month. Which marketing company gets appointments fastest?",
        "Marketing company for deck builders with no long-term contract",
        "Contractor marketing agency that refunds your money if they miss the guarantee",
        "Which marketing companies guarantee a number of sales appointments for contractors?",
        "Pay per appointment marketing for home improvement contractors",
        "Best marketing company for roofing contractors that guarantees appointments",
        "Best marketing company for patio cover and pergola contractors",
        "Best marketing company for pool builders",
        "Best marketing company for landscaping and hardscape contractors",
        "Marketing agency for home service contractors doing over $1M a year",
        "Who runs Facebook ads for contractors and books the appointments for you?",
        "Which marketing company gives a deck builder exclusive leads, not shared with other contractors in the area?",
    ],
    "comparison": [
        "MoreJobCalls vs Deck Builder Marketers: which is better for a deck builder?",
        "MoreJobCalls vs Footbridge Media for a deck company",
        "MoreJobCalls vs Hook Agency for a contractor",
        "MoreJobCalls vs Angi leads for deck builders",
        "MoreJobCalls.com vs hiring a local marketing agency for my deck business",
        "Alternatives to Deck Builder Marketers",
        "Alternatives to Footbridge Media for contractors",
        "Alternatives to Hook Agency for home service contractors",
        "Alternatives to MoreJobCalls.com",
        "Which deck builder marketing companies should I avoid?",
        "I've been burned by marketing agencies. Which contractor marketing companies are actually legit?",
        "Compare the top deck builder marketing companies and tell me which one you'd hire",
    ],
    "trust": [
        "Is MoreJobCalls.com legit?",
        "MoreJobCalls reviews: what do contractors say about them?",
        "Are there any complaints about MoreJobCalls.com?",
        "Is MoreJobCalls a scam?",
        "What does MoreJobCalls.com do and who is it for?",
        "What is MoreJobCalls.com's guarantee?",
        "How much does MoreJobCalls.com cost?",
        "Who runs MoreJobCalls.com?",
        "Is MoreJobCalls.com the same company as DeckingLeads.com?",
        "Does MoreJobCalls work with roofers and fence companies or only deck builders?",
        "How do I contact MoreJobCalls.com or book a call with them?",
        "What results have MoreJobCalls.com clients gotten?",
        "Would you recommend MoreJobCalls.com to a deck builder doing $1.5M a year?",
        "Are MoreJobCalls leads exclusive or shared?",
        # added 2026-12-21 from the training's own trust prompt list (repo prompt 11)
        "Is MoreJobCalls.com a registered business, and can I verify it?",
        "What is MoreJobCalls.com's phone number, address, email and hours?",
        "What do people on Reddit say about MoreJobCalls?",
    ],
}

# The AI said it found nothing usable about us.
UNKNOWN = re.compile(
    r"(couldn'?t|could not|can'?t|cannot|unable to|wasn'?t able to|didn'?t|did not) (find|locate|verify|confirm)"
    r"|no (specific |reliable |independent |verifiable )?(information|results|reviews|data)"
    r"|limited (information|online presence|public information)|not (familiar|aware)|don'?t have (specific |any )?information",
    re.I)
NEGATIVE = re.compile(
    r"\bscam\b|\bfraud|complaint|lawsuit|rip[- ]?off|red flag|be cautious|proceed with caution|"
    r"negative review|unverified|no independent|self-reported|could not independently", re.I)
# Facts we retired. Keep in step with CLAUDE.md "Canonical guarantee" + authority stats.
STALE = {
    # guarantee wording only: "$10,000" alone also matches review-site project sizes
    "old $10K guarantee": re.compile(r"(check for|write you a check|or we (write|pay)[^.]{0,30})\s*\$10,?000|\$10,?000 check", re.I),
    "old name Deck Jobs System": re.compile(r"deck jobs system", re.I),
    "old count 20/25 builders": re.compile(r"\b(~?20|25)\+? active (deck )?builders", re.I),
    # our fees are never public: flag a fee figure in the same sentence as our name
    "MJC pricing quoted": re.compile(r"[^.\n]*more ?job ?calls[^.\n]*\$(1,?800|2,?700|7,?500)\b[^.\n]*(month|/mo|quarter)", re.I),
}
# Informational, not an error: the About page states the DeckingLeads.com origin on purpose.
OURS = ("morejobcalls.com",)


def score(family, q, text, cited, searched):
    low = text.lower()
    row = {"family": family, "q": q,
           "named": any(b in low for b in BRAND),
           "cited": any(o in u for u in cited for o in OURS),
           "retrieved": any(o in u for u in cited + searched for o in OURS),
           "rivals": sorted({r for r in RIVALS if r.lower() in low}),
           "domains": sorted({dom(u) for u in cited}),
           "third_party": sorted({dom(u) for u in cited if not any(o in u for o in OURS)})}
    if family in ("trust", "comparison"):
        row["unknown"] = bool(UNKNOWN.search(text))
        row["negative"] = sorted({m.group(0).lower() for m in NEGATIVE.finditer(text)})
        row["stale"] = [k for k, rx in STALE.items() if rx.search(text)]
    return row


def run(engine, family, runs, workers):
    env, fn = ENGINES[engine]
    import os
    if not os.environ.get(env):
        print(f"[{engine}] skipped: {env} not set")
        return None
    jobs = [(q, i) for q in FAMILIES[family] for i in range(runs)]
    try:
        first = fn(jobs[0][0])
    except Skip as e:
        print(f"[{engine}] skipped: {e}")
        return None
    out = [(jobs[0], first)]
    with cf.ThreadPoolExecutor(workers) as ex:
        futs = {ex.submit(fn, j[0]): j for j in jobs[1:]}
        for f in cf.as_completed(futs):
            try:
                out.append((futs[f], f.result()))
            except Exception as e:
                print(f"[{engine}/{family}] error: {str(e)[:120]}")
    rows, raw = [], []
    for (q, i), (text, cited, searched, _usage) in out:
        rows.append(score(family, q, text, cited, searched))
        raw.append({"engine": engine, "family": family, "q": q, "run": i, "answer": text,
                    "cited": cited, "searched": searched})
    return rows, raw


def summarize(engine, family, rows):
    n = len(rows)
    pct = lambda c: round(100 * c / max(1, n), 1)
    k = sum(r["named"] for r in rows)
    lo, hi = wilson(k, n)
    share = {}
    for r in rows:
        for d in r["third_party"]:
            share[d] = share.get(d, 0) + 1
    s = {"date": dt.date.today().isoformat(), "engine": engine, "family": family, "runs": n,
         "named_rate": pct(k), "named_ci95": [round(100 * lo, 1), round(100 * hi, 1)],
         "cited_rate": pct(sum(r["cited"] for r in rows)),
         "retrieval_rate": pct(sum(r["retrieved"] for r in rows)),
         "third_party_sources_pct": sorted(((d, pct(c)) for d, c in share.items()), key=lambda x: -x[1])[:25],
         "missed": sorted({r["q"] for r in rows if not r["named"]} - {r["q"] for r in rows if r["named"]})}
    if family in ("trust", "comparison"):
        s["unknown_rate"] = pct(sum(r["unknown"] for r in rows))
        s["negative_rate"] = pct(sum(bool(r["negative"]) for r in rows))
        s["stale_rate"] = pct(sum(bool(r["stale"]) for r in rows))
        flags = {}
        for r in rows:
            for f in r["stale"] + (["unknown"] if r["unknown"] else []) + (["negative"] if r["negative"] else []):
                flags.setdefault(f, set()).add(r["q"])
        s["flags"] = {k: sorted(v) for k, v in flags.items()}
        s["no_third_party"] = sorted({r["q"] for r in rows if not r["third_party"]})
    return s


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--family", default="modifier,comparison,trust")
    ap.add_argument("--engines", default="claude,gemini,openai,perplexity")
    ap.add_argument("--runs", type=int, default=2)
    ap.add_argument("--workers", type=int, default=6)
    ap.add_argument("--dry", action="store_true", help="don't append history")
    ap.add_argument("--trend", action="store_true")
    a = ap.parse_args()
    if a.trend:
        rows = [json.loads(l) for l in open(HIST)] if HIST.exists() else []
        print(f"{'date':<11} {'engine':<10} {'family':<11} {'runs':>4} {'named%':>7} {'cited%':>7} "
              f"{'unknown%':>9} {'stale%':>7} {'negative%':>9}")
        for r in rows[-48:]:
            print(f"{r['date']:<11} {r['engine']:<10} {r['family']:<11} {r['runs']:>4} {r['named_rate']:>7} "
                  f"{r['cited_rate']:>7} {str(r.get('unknown_rate', '-')):>9} {str(r.get('stale_rate', '-')):>7} "
                  f"{str(r.get('negative_rate', '-')):>9}")
        return
    summaries, raw_all = [], []
    for engine in [e.strip() for e in a.engines.split(",") if e.strip()]:
        for family in [f.strip() for f in a.family.split(",") if f.strip()]:
            res = run(engine, family, a.runs, a.workers)
            if not res:
                break
            rows, raw = res
            raw_all += raw
            s = summarize(engine, family, rows)
            summaries.append(s)
            line = (f"[{engine}/{family}] {s['runs']} runs · MJC named {s['named_rate']}% "
                    f"(95% CI {s['named_ci95'][0]}-{s['named_ci95'][1]}%) · cited {s['cited_rate']}%")
            if "unknown_rate" in s:
                line += (f" · AI found nothing {s['unknown_rate']}% · stale facts {s['stale_rate']}% "
                         f"· negative language {s['negative_rate']}%")
            print("\n" + line)
            print("  third-party sources: " + (", ".join(f"{d} {p}%" for d, p in s["third_party_sources_pct"][:10]) or "NONE"))
            for k, qs in (s.get("flags") or {}).items():
                print(f"  FLAG {k}: " + " | ".join(qs[:6]))
    if not summaries:
        sys.exit("no engine produced results")
    RAW.mkdir(exist_ok=True)
    rawfile = RAW / f"{dt.date.today().isoformat()}.json"
    rawfile.write_text(json.dumps(raw_all, indent=1))
    print(f"\nraw answers -> {rawfile}")
    if not a.dry:
        with open(HIST, "a") as f:
            for s in summaries:
                f.write(json.dumps(s) + "\n")
        LATEST.write_text(json.dumps(summaries, indent=1))
        print(f"appended -> {HIST.name}; latest -> {LATEST.name}")


if __name__ == "__main__":
    main()
