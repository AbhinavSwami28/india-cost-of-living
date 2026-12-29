#!/usr/bin/env python3
"""Print site stats from Netlify Blobs store "stats" (written by /api/track).

Usage: python3 scripts/site-stats.py [--days N]
Needs the Netlify CLI logged in to the site (run `netlify status` first).
"""
import json, os, subprocess, sys
from collections import defaultdict
from datetime import datetime, timedelta, timezone

NETLIFY = os.environ.get("NETLIFY_BIN", "netlify")
STORE = "stats"

def run(args):
    return subprocess.run([NETLIFY, *args], capture_output=True, text=True, check=True).stdout

def keys():
    out = run(["blobs:list", STORE, "--json"])
    data = json.loads(out)
    items = data if isinstance(data, list) else data.get("blobs", [])
    return [i["key"] if isinstance(i, dict) else i for i in items]

def value(key):
    return int(json.loads(run(["blobs:get", STORE, key]) or "0") or 0)

def main():
    days = 30
    if "--days" in sys.argv:
        days = int(sys.argv[sys.argv.index("--days") + 1])
    counts = {k: value(k) for k in keys()}

    def top(prefix, n=25):
        rows = [(k[len(prefix):] or "/", v) for k, v in counts.items() if k.startswith(prefix)]
        return sorted(rows, key=lambda r: -r[1])[:n]

    print("== Cities people look at (city pages + compare pages) ==")
    for name, v in top("city/"):
        print(f"{v:>7}  {name}")
    print("\n== Compare pairs ==")
    for name, v in top("pair/"):
        print(f"{v:>7}  {name}")
    print("\n== Tool use by city (calculator, salary check, compare, offer) ==")
    for name, v in top("tool/"):
        print(f"{v:>7}  {name}")
    print("\n== Events ==")
    for name, v in top("event/"):
        print(f"{v:>7}  {name}")
    print("\n== Visits by country ==")
    for name, v in top("country/"):
        print(f"{v:>7}  {name}")
    print("\n== Pages ==")
    for name, v in top("page/", 20):
        print(f"{v:>7}  {name}")
    print(f"\n== Daily pageviews (last {days} days, IST) ==")
    day_rows = {k[len("day/"):]: v for k, v in counts.items() if k.startswith("day/")}
    start = datetime.now(timezone.utc) + timedelta(hours=5, minutes=30) - timedelta(days=days - 1)
    total = 0
    for i in range(days):
        d = (start + timedelta(days=i)).strftime("%Y-%m-%d")
        v = day_rows.get(d, 0)
        total += v
        print(f"{d}  {v:>6}  " + "#" * min(v // max(1, max(day_rows.values() or [1]) // 60), 60))
    print(f"total pageviews in window: {total}")

if __name__ == "__main__":
    main()
