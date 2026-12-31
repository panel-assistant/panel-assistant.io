#!/usr/bin/env python3
"""NSPanel Pro firmware OTA index, URL monitor and discovery.

The fw-120p.dat and fw-86p.dat files are canonical. Probe records a seven-day
availability history; discover finds and validates candidate CDN releases.
The site generator reads the canonical data files and preserved history branches.
"""

import argparse
import datetime
import gzip
import hashlib
import http.client
import json
import os
import re
import sys
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from html.parser import HTMLParser
from concurrent.futures import ThreadPoolExecutor

HOST = "https://global-otadl2bsy.coolkit.cc"
HERE = os.path.dirname(os.path.abspath(__file__))

# (display name, sub-title, data file)
DEVICES = [
    ("120P", "750×1334, rk3326-S", "fw-120p.dat"),
    ("86P", "480×480, PX30", "fw-86p.dat"),
]

WINDOW_HOURS = 24 * 7    # 7-day rolling window
MAX_POINTS = 7           # one dot per day
PROBE_TIMEOUT = 20
PROBE_WORKERS = 16
# A discover probe reads at most this much of a body. A ranged 206 or a 403
# is far smaller; an edge that ignores Range would otherwise send a whole ZIP.
PROBE_READ_LIMIT = 64 * 1024
# --------------------------------------------------------------------------- #
# data parsing + URL builders (shared by discovery, probe and archive)
# --------------------------------------------------------------------------- #

def human(b):
    return f"{b} ({b / 1048576:.1f} MB)"


def vkey(v):
    return tuple(int(x) for x in v.split("."))


def parse(path):
    d = {"fulls": [], "diffs": [], "apks": [], "suffix": "", "apkfmt": "", "channel": ""}
    with open(path) as fh:
        for raw in fh:
            line = raw.strip()
            if not line or line.startswith("#"):
                continue
            if line.startswith("channel "):
                d["channel"] = line.split(" ", 1)[1].strip()
            elif line.startswith("diffsuffix"):
                parts = line.split(" ", 1)
                d["suffix"] = parts[1].strip() if len(parts) > 1 else ""
            elif line.startswith("apkfmt "):
                d["apkfmt"] = line.split(" ", 1)[1].strip()
            elif line.startswith("full|"):
                _, ver, idx, fn, sz = line.split("|")
                d["fulls"].append((ver, idx, fn, int(sz)))
            elif line.startswith("diff|"):
                p = line.split("|")
                to, idx = p[1], p[2]
                for fs in p[3:]:
                    frm, sz = fs.split(":")
                    d["diffs"].append((to, frm, idx, int(sz)))
            elif line.startswith("apk|"):
                _, ver, idx, sz = line.split("|")
                d["apks"].append((ver, idx, int(sz)))
    return d


def full_url(d, idx, fn):
    return f"{HOST}/{d['channel']}/rom/{idx}/{fn}"


def diff_url(d, idx, frm, to):
    return f"{HOST}/{d['channel']}/rom-diff/{idx}/CK_{frm}_{to}{d['suffix']}-diff.zip"


def apk_url(d, idx, ver):
    return f"{HOST}/{d['channel']}/apk/{idx}/{d['apkfmt']}{ver}.apk"


def all_urls(devices):
    """Every downloadable URL across all devices (deduped, stable order)."""
    return list(all_url_sizes(devices))


def all_url_sizes(devices):
    """Every downloadable URL mapped to its expected total byte size."""
    urls = {}
    for d in devices:
        for ver, idx, fn, sz in d["fulls"]:
            urls[full_url(d, idx, fn)] = sz
        for to, frm, idx, sz in d["diffs"]:
            urls[diff_url(d, idx, frm, to)] = sz
        for ver, idx, sz in d["apks"]:
            urls[apk_url(d, idx, ver)] = sz
    return urls


def load_devices():
    return [parse(os.path.join(HERE, fn)) for _, _, fn in DEVICES]


# --------------------------------------------------------------------------- #
# history
# --------------------------------------------------------------------------- #

def load_history(path):
    try:
        with open(path) as fh:
            h = json.load(fh)
    except (FileNotFoundError, json.JSONDecodeError):
        h = {}
    h.setdefault("samples", [])
    return h


def save_history(path, h):
    with open(path, "w") as fh:
        json.dump(h, fh, separators=(",", ":"))


def trim(h, now):
    cutoff = now - WINDOW_HOURS * 3600 - 1800   # 30 min grace for scheduler jitter
    latest_by_day = {}
    for sample in h["samples"]:
        timestamp = sample.get("t", 0)
        if timestamp < cutoff:
            continue
        day = timestamp // 86400
        previous = latest_by_day.get(day)
        if previous is None or timestamp >= previous.get("t", 0):
            latest_by_day[day] = sample
    h["samples"] = [latest_by_day[day] for day in sorted(latest_by_day)][-MAX_POINTS:]



# --------------------------------------------------------------------------- #
# probe
# --------------------------------------------------------------------------- #

def response_total_size(response):
    """Read the complete object size from a range or full response."""
    if response.status == 206:
        content_range = response.headers.get("Content-Range", "")
        try:
            return int(content_range.rsplit("/", 1)[1])
        except (IndexError, ValueError):
            return None
    if response.status == 200:
        try:
            return int(response.headers.get("Content-Length", ""))
        except ValueError:
            return None
    return None


def probe_one(url, expected_size):
    req = urllib.request.Request(url, method="GET")
    req.add_header("Range", "bytes=0-0")
    req.add_header("User-Agent", "ha-paneld-firmware-monitor")
    try:
        t0 = time.time()
        with urllib.request.urlopen(req, timeout=PROBE_TIMEOUT) as r:
            ms = int((time.time() - t0) * 1000)
            return response_total_size(r) == expected_size, ms
    except urllib.error.HTTPError:
        return False, None      # 403 (missing) → down
    except Exception:
        return False, None


# --------------------------------------------------------------------------- #
# discover — find versions that are on the CDN but not yet in the .dat
# --------------------------------------------------------------------------- #

ZIP_MAGIC = b"PK\x03\x04"
# APK indices have jumped by up to 29 between releases, so their window stays
# wide; APK probes are cheap (one per index and version). ROM diff indices have
# never advanced by more than 4, and each diff index is crossed with every
# candidate version and source, so its window is twice that gap.
DISCOVER_INDEX_WINDOW = 32
DISCOVER_DIFF_INDEX_WINDOW = 8
DISCOVER_MINOR_WINDOW = 4
DISCOVER_PATCH_WINDOW = 8
# Waits before each retry of a throttled (429), unavailable (5xx) or timed-out
# probe. Sixteen parallel workers can briefly trip the CDN's rate limit.
DISCOVER_RETRY_DELAYS = (5, 15, 45)
TRANSIENT_HTTP_CODES = {429, 500, 502, 503, 504}
# A dropped or reset connection (http.client.RemoteDisconnected is both a
# ConnectionResetError and an HTTPException), a timeout or a DNS blip.
TRANSIENT_ERRORS = (OSError, http.client.HTTPException)


class CdnUnreachable(Exception):
    """A probe still failed transiently after every retry: a vendor outage."""

# Retries and waits across one discover run, printed so a slow scheduled run
# says where its time went.
_discover_stats = {"probes": 0, "retries": 0, "slept": 0}
_discover_stats_lock = threading.Lock()


def _count(**kv):
    with _discover_stats_lock:
        for k, v in kv.items():
            _discover_stats[k] += v


# Each discover worker keeps one HTTPS connection open and reuses it. A
# fresh connection per probe (urllib's behaviour) spends a TCP and TLS
# handshake on every one of ~8,900 probes, which is most of a probe's time
# from a hosted runner. The CDN keeps 403 and 206 responses alive.
_connections = threading.local()
# How a server's close of an idle kept-alive connection surfaces on reuse.
STALE_CONNECTION_ERRORS = (http.client.RemoteDisconnected, ConnectionResetError,
                           BrokenPipeError, ConnectionAbortedError)


class _Buffered:
    """A fully read response: the connection can serve the next probe."""

    def __init__(self, status, headers, body):
        self.status, self.headers, self._body = status, headers, body

    def read(self, n=-1):
        return self._body if n is None or n < 0 else self._body[:n]

    def __enter__(self):
        return self

    def __exit__(self, *_exc):
        return False


def _open(req, timeout):
    """urlopen's contract for a discover probe, over this thread's connection.

    Returns a response for 2xx and raises urllib.error.HTTPError for 4xx/5xx,
    exactly as urlopen does. Anything urlopen would treat differently (a
    proxy, a redirect, a non-HTTPS URL) is handed to urlopen itself.
    """
    parts = urllib.parse.urlsplit(req.full_url)
    if parts.scheme != "https" or urllib.request.getproxies().get("https"):
        return urllib.request.urlopen(req, timeout=timeout)
    path = parts.path + (f"?{parts.query}" if parts.query else "")
    pool = _connections.__dict__.setdefault("by_host", {})
    reused = parts.netloc in pool
    conn = pool.get(parts.netloc) or http.client.HTTPSConnection(parts.netloc, timeout=timeout)
    pool[parts.netloc] = conn
    try:
        conn.request("GET", path, headers=dict(req.header_items()))
        response = conn.getresponse()
        body = response.read(PROBE_READ_LIMIT)
    except TRANSIENT_ERRORS as exc:
        conn.close()
        del pool[parts.netloc]
        if not reused or not isinstance(exc, STALE_CONNECTION_ERRORS):
            raise
        # The CDN closed an idle kept-alive connection: that is not an
        # answer about the object, so ask once more on a new connection.
        # A failure there is a real one and gets discover_one's retries.
        return _open(req, timeout)
    if not response.isclosed():
        # Part of the body is still unread, so the connection cannot carry
        # another request. Drop it; the next probe opens a fresh one.
        conn.close()
        del pool[parts.netloc]
    if 300 <= response.status < 400:
        return urllib.request.urlopen(req, timeout=timeout)
    if response.status >= 400:
        raise urllib.error.HTTPError(req.full_url, response.status, response.reason,
                                     response.headers, None)
    return _Buffered(response.status, response.headers, body)


def discover_one(url):
    """Return the object's total size if `url` is a real ZIP, else None.

    The CDN answers 403 for anything that does not exist, so a 206 with ZIP
    magic is the only positive signal. Reading the first four bytes rather
    than one costs nothing and rejects a non-ZIP body that still ranges.
    """
    req = urllib.request.Request(url, method="GET")
    req.add_header("Range", "bytes=0-3")
    req.add_header("User-Agent", "ha-paneld-firmware-monitor")
    _count(probes=1)
    for delay in DISCOVER_RETRY_DELAYS + (None,):
        try:
            with _open(req, timeout=PROBE_TIMEOUT) as r:
                total = response_total_size(r)
                if total is None or r.read(4) != ZIP_MAGIC:
                    return None
                return total
        except urllib.error.HTTPError as exc:
            if exc.code == 403:
                return None         # This CDN's explicit missing-object response.
            if exc.code not in TRANSIENT_HTTP_CODES:
                raise
            if delay is None:
                raise CdnUnreachable(f"HTTP {exc.code}") from exc
        except TRANSIENT_ERRORS as exc:
            if delay is None:
                raise CdnUnreachable(f"{type(exc).__name__}: {exc}") from exc
        # A throttled, briefly unavailable or disconnecting CDN is not an
        # answer. Wait and ask again; a persistent failure ends the run as a
        # warning (cmd_discover), never as "not found".
        _count(retries=1, slept=delay)
        time.sleep(delay)


def candidate_versions(
    known,
    minor_window=DISCOVER_MINOR_WINDOW,
    patch_window=DISCOVER_PATCH_WINDOW,
):
    """Plausible successors to the highest known version.

    Sonoff skips freely: 4.0.x jumped straight to 4.4.0, so a patch+1 guess
    alone would miss a release permanently. Cover the next few patches, the
    next few minors at .0/.1, and the next major.
    """
    major, minor, patch = vkey(known)
    out = []
    for p in range(patch + 1, patch + 1 + patch_window):
        out.append(f"{major}.{minor}.{p}")
    for m in range(minor + 1, minor + 1 + minor_window):
        for p in range(patch_window):
            out.append(f"{major}.{m}.{p}")
    out.append(f"{major + 1}.0.0")
    return out


def newest_version(entries):
    """Highest version across (ver, ...) tuples, by numeric key."""
    return max((e[0] for e in entries), key=vkey)


def rom_states(d):
    """Every version a panel's ROM can actually be sitting on.

    These are the plausible sources of an inbound diff: full ROMs, previous
    diff targets, and versions already used as a diff source. The newest
    release must be included even though it has never been a source yet —
    it is the single most likely upgrade origin, and deriving the set from
    observed sources alone would silently exclude it.
    """
    states = {frm for _t, frm, _i, _s in d["diffs"]}
    states |= {to for to, _f, _i, _s in d["diffs"]}
    states |= {ver for ver, _idx, _fn, _sz in d["fulls"]}
    return states


def probe_all(urls):
    """discover_one over `urls` in parallel, in order.

    A probe that still fails after its retries ends the sweep at once: the
    queued probes are cancelled rather than each waiting out its own retries
    against a CDN that is down.
    """
    ex = ThreadPoolExecutor(max_workers=PROBE_WORKERS)
    try:
        return list(ex.map(discover_one, urls))
    finally:
        ex.shutdown(wait=True, cancel_futures=True)


def diff_sources(d):
    """ROM versions a new diff can plausibly start from.

    Sonoff drops old diff sources at a ROM checkpoint and has never added one
    older than the oldest source of its newest diff (3.5.0 and 3.0.0 gave way
    to 4.0.12 on the two channels). Probing every ROM state ever seen crossed
    the whole search with sources retired years ago and pushed the daily run
    past its time limit.
    """
    newest = max((to for to, _f, _i, _s in d["diffs"]), key=vkey)
    floor = min((frm for to, frm, _i, _s in d["diffs"] if to == newest), key=vkey)
    return {v for v in rom_states(d) if vkey(v) >= vkey(floor)}


def discover_device(d, index_window, minor_window, diff_index_window=DISCOVER_DIFF_INDEX_WINDOW):
    """Probe one channel for unindexed APKs and their inbound ROM diffs.

    Returns (findings, searched) where `searched` records the exact window
    that was covered, so a miss is diagnosable rather than silent.
    """
    known_apk = {v for v, _idx, _sz in d["apks"]}
    known_versions = known_apk | {to for to, _f, _i, _s in d["diffs"]}
    newest = max(known_versions, key=vkey)
    versions = [v for v in candidate_versions(newest, minor_window) if v not in known_versions]

    max_apk_idx = max(int(idx) for _v, idx, _s in d["apks"])
    apk_indices = list(range(max_apk_idx + 1, max_apk_idx + 1 + index_window))

    apk_urls = {}
    for idx in apk_indices:
        for ver in versions:
            apk_urls[apk_url(d, idx, ver)] = (idx, ver)

    sizes = probe_all(apk_urls)

    findings = []
    for (url, (idx, ver)), size in zip(apk_urls.items(), sizes):
        if size is not None:
            findings.append({"kind": "apk", "version": ver, "index": idx, "bytes": size, "url": url})

    searched = {
        "channel": d["channel"],
        "apk_indices": [apk_indices[0], apk_indices[-1]],
        "versions": versions,
        "diff_indices": None,
    }

    # A release can be ROM-diff-only, so its diff must not depend on finding an
    # APK for the same version first. Probe every candidate target directly.
    max_diff_idx = max(int(idx) for _t, _f, idx, _s in d["diffs"])
    diff_indices = list(range(max_diff_idx + 1, max_diff_idx + 1 + diff_index_window))
    froms = sorted(diff_sources(d), key=vkey)
    diff_urls = {}
    for idx in diff_indices:
        for ver in versions:
            for frm in froms:
                diff_urls[diff_url(d, idx, frm, ver)] = (idx, ver, frm)
    dsizes = probe_all(diff_urls)
    for (url, (idx, ver, frm)), size in zip(diff_urls.items(), dsizes):
        if size is not None:
            findings.append({"kind": "diff", "version": ver, "index": idx,
                             "from": frm, "bytes": size, "url": url})
    searched["diff_indices"] = [diff_indices[0], diff_indices[-1]]
    searched["diff_froms"] = froms
    searched["probes"] = len(apk_urls) + len(diff_urls)

    return findings, searched


def validate_harness(devices):
    """Prove the prober can see objects that are known to exist.

    Without this a broken prober, a DNS failure or a CDN change would report
    'nothing new' forever. Every device must confirm, and the check uses the
    newest indexed APK because that is the object most like what discovery is
    looking for.
    """
    ok = True
    for d in devices:
        ver, idx, expected = max(d["apks"], key=lambda a: vkey(a[0]))
        url = apk_url(d, idx, ver)
        size = discover_one(url)
        if size == expected:
            print(f"harness ok: {d['channel']} {ver} ({expected} bytes)")
        else:
            print(f"harness FAILED: {d['channel']} {ver} expected {expected}, got {size} — {url}")
            ok = False
    return ok


def format_findings(findings):
    """Render findings as `.dat` lines, one per version and kind.

    Diffs are grouped onto a single line per target, matching the existing
    format, with sources in ascending version order.
    """
    lines = []
    apks = sorted((f for f in findings if f["kind"] == "apk"), key=lambda f: vkey(f["version"]))
    for f in apks:
        lines.append(("apk", f"apk|{f['version']}|{f['index']}|{f['bytes']}"))

    diffs = [f for f in findings if f["kind"] == "diff"]
    by_target = {}
    for f in diffs:
        by_target.setdefault((f["version"], f["index"]), []).append(f)
    for (ver, idx) in sorted(by_target, key=lambda k: vkey(k[0])):
        group = sorted(by_target[(ver, idx)], key=lambda f: vkey(f["from"]))
        joined = "|".join(f"{f['from']}:{f['bytes']}" for f in group)
        lines.append(("diff", f"diff|{ver}|{idx}|{joined}"))
    return lines


def apply_findings(path, findings):
    """Append `.dat` lines after the last existing entry of the same kind.

    Appending inside the existing group keeps the file readable; the rendered
    tables sort by version regardless, so placement never changes output.
    """
    new_lines = format_findings(findings)
    if not new_lines:
        return 0
    lines = open(path).read().rstrip("\n").split("\n")
    for kind, text in new_lines:
        if text in lines:
            continue
        last = max((i for i, l in enumerate(lines) if l.startswith(f"{kind}|")), default=len(lines) - 1)
        lines.insert(last + 1, text)
    open(path, "w").write("\n".join(lines) + "\n")
    return len(new_lines)


def set_github_output(**kv):
    path = os.environ.get("GITHUB_OUTPUT")
    if not path:
        return
    with open(path, "a") as fh:
        for k, v in kv.items():
            fh.write(f"{k}={v}\n")


def cmd_discover(args):
    devices = load_devices()
    started = time.monotonic()
    _discover_stats.update(probes=0, retries=0, slept=0)
    try:
        return _discover(devices, args)
    except CdnUnreachable as exc:
        # The CDN kept failing after every retry. That is a vendor outage,
        # not a finding and not a broken prober: no probe has written
        # anything yet, so the index is unchanged; tomorrow's run searches
        # again. Any other error, including a non-transient HTTP status from
        # the harness, still fails the run.
        print(f"::warning::Sonoff CDN unreachable after retries ({exc}); "
              "index left unchanged")
        set_github_output(found="false")
        return 0
    finally:
        print(f"discover: {_discover_stats['probes']} probes, {_discover_stats['retries']} retries, "
              f"{_discover_stats['slept']} s waiting, {time.monotonic() - started:.0f} s total",
              flush=True)


def _discover(devices, args):
    if not validate_harness(devices):
        print("discovery aborted: the prober could not see known-good objects, "
              "so a negative result would be meaningless.")
        set_github_output(harness_ok="false", found="false")
        return 2

    all_findings = []
    per_device = []
    for d in devices:
        t0 = time.monotonic()
        findings, searched = discover_device(d, args.index_window, args.minor_window)
        per_device.append((d, findings))
        lo, hi = searched["apk_indices"]
        print(f"searched {searched['channel']}: apk indices {lo}-{hi} × "
              f"{len(searched['versions'])} candidate versions "
              f"({', '.join(searched['versions'])}); "
              f"{searched['probes']} probes in {time.monotonic() - t0:.0f} s")
        if searched["diff_indices"]:
            dlo, dhi = searched["diff_indices"]
            print(f"searched {searched['channel']}: rom-diff indices {dlo}-{dhi} × "
                  f"from {', '.join(searched['diff_froms'])}")
        all_findings.extend(findings)

    if not all_findings:
        print("no unindexed firmware found in the searched window")
        set_github_output(harness_ok="true", found="false")
        return 0

    print(f"\nFOUND {len(all_findings)} unindexed object(s):")
    for f in sorted(all_findings, key=lambda x: (vkey(x["version"]), x["kind"], x["url"])):
        label = f"{f['kind']} {f['version']}"
        if f["kind"] == "diff":
            label += f" ← {f['from']}"
        print(f"  {label}  idx={f['index']}  {human(f['bytes'])}  {f['url']}")

    versions = sorted({f["version"] for f in all_findings}, key=vkey)
    set_github_output(harness_ok="true", found="true", versions=",".join(versions))

    if args.apply:
        written = 0
        for (d, findings), (_name, _sub, fn) in zip(per_device, DEVICES):
            if findings:
                written += apply_findings(os.path.join(HERE, fn), findings)
        print(f"\nappended {written} line(s) to the index — re-run `probe` to validate "
              f"every new URL and byte size against the CDN")

    if args.json:
        with open(args.json, "w") as fh:
            json.dump(all_findings, fh, indent=2, sort_keys=True)
        print(f"\nwrote {args.json}")
    return 0


def cmd_probe(args):
    from shelly_firmware import head_size, load_dat

    devices = load_devices()
    url_sizes = all_url_sizes(devices)
    entries = list(url_sizes.items())
    with ThreadPoolExecutor(max_workers=PROBE_WORKERS) as ex:
        outcomes = list(ex.map(lambda item: probe_one(*item), entries))
    results = {u: (1 if up else 0) for (u, _size), (up, _ms) in zip(entries, outcomes)}
    sonoff_up = sum(results.values())

    # Shelly replaces old objects in place, so a 404 is an expected historical
    # observation and does not trigger Sonoff's one-hour outage retry. Reuse
    # Shelly's validated URL and pinned-CA HEAD path for every indexed object.
    shelly_entries = load_dat(os.path.join(HERE, "fw-shelly-walldisplay.dat"))

    def check_shelly(entry):
        try:
            size = head_size(entry["track"], entry["cdn_url"])
        except urllib.error.HTTPError as exc:
            if exc.code not in (403, 404):
                raise
            return entry["cdn_url"], 0
        return entry["cdn_url"], int(size == entry["bytes"])

    with ThreadPoolExecutor(max_workers=PROBE_WORKERS) as ex:
        for url, up in ex.map(check_shelly, shelly_entries):
            results[url] = up

    h = load_history(args.history)
    now = int(time.time())
    h["samples"].append({"t": now, "r": results})
    trim(h, now)
    save_history(args.history, h)
    set_github_output(sample_written="true")

    down = len(entries) - sonoff_up
    shelly_up = sum(results[e["cdn_url"]] for e in shelly_entries)
    print(f"probed {len(entries)} Sonoff URLs at {time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime(now))}: "
          f"{sonoff_up} up, {down} down; {shelly_up}/{len(shelly_entries)} Shelly URLs available "
          f"({len(h['samples'])} samples retained)")
    return 1 if down > 0 else 0


SONOFF_NOTES_URL = "https://sonoff.tech/en-us/blogs/news/sonoff-nspanel-pro-version-update-information-and-faq"


class SonoffNotesParser(HTMLParser):
    """Read only explicit version headings; a gap is never inferred to have notes."""
    def __init__(self):
        super().__init__()
        self.sections = {}
        self.version = None
        self.heading = None
        self.skip = 0

    def handle_starttag(self, tag, attrs):
        if tag in ("script", "style"):
            self.skip += 1
        if re.fullmatch(r"h[1-6]", tag):
            self.heading = []

    def handle_data(self, text):
        if self.skip:
            return
        if self.heading is not None:
            self.heading.append(text)
        elif self.version:
            self.sections[self.version].append(text)

    def handle_endtag(self, tag):
        if tag in ("script", "style"):
            self.skip -= 1
        if re.fullmatch(r"h[1-6]", tag) and self.heading is not None:
            title = " ".join("".join(self.heading).split())
            match = re.match(r"^V?([0-9]+\.[0-9]+\.[0-9]+)(?:[^0-9.]|$)", title, re.I)
            if match:
                self.version = match[1]
                if self.version in self.sections:
                    raise ValueError("duplicate vendor version heading")
                self.sections[self.version] = []
            elif title.upper() == "FAQ":
                self.version = None
            elif self.version:
                self.sections[self.version].append(title)
            self.heading = None


def parse_sonoff_notes(html):
    parser = SonoffNotesParser()
    parser.feed(html)
    sections = {version: " ".join(" ".join(parts).split()) for version, parts in parser.sections.items()}
    if not sections or any(not text for text in sections.values()):
        raise ValueError("vendor page has no complete release-note sections")
    return sections


NOTES_CAPTURE_MAX_AGE = datetime.timedelta(days=3)
NOTES_CAPTURE_POLLS = 6
NOTES_CAPTURE_POLL_WAIT = 30
NOTES_REPLAY_TRIES = 3


def fetch_notes_html(url):
    from secure_urlopen import urlopen
    request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0", "Accept": "text/html"})
    with urlopen(request, timeout=30) as response:
        data = response.read(8 * 1024 * 1024 + 1)
        if len(data) > 8 * 1024 * 1024:
            raise ValueError("vendor notes exceed size limit")
        if response.headers.get("Content-Encoding") == "gzip":
            data = gzip.decompress(data)
    return data.decode("utf-8")


def archived_notes_html(url):
    """The vendor page from a recent public archive capture, or None when there is none."""
    from wayback_archive import available, auth_header, submit

    def recent():
        oldest = datetime.datetime.now(datetime.timezone.utc) - NOTES_CAPTURE_MAX_AGE
        stamp = available(url)
        return stamp if stamp and stamp >= oldest.strftime("%Y%m%d%H%M%S") else None

    stamp = recent()
    if not stamp and auth_header()[1]:
        submit(url, freshness="1d")
        for _ in range(NOTES_CAPTURE_POLLS):
            time.sleep(NOTES_CAPTURE_POLL_WAIT)
            stamp = recent()
            if stamp:
                break
    if not stamp:
        return None
    print(f"Sonoff release notes: read from the archive capture of {stamp}")
    # The archive drops connections when it is busy, so one failed read is not an answer.
    for attempt in range(1, NOTES_REPLAY_TRIES + 1):
        try:
            return fetch_notes_html(f"https://web.archive.org/web/{stamp}id_/{url}")
        except OSError as exc:
            if attempt == NOTES_REPLAY_TRIES:
                raise
            print(f"Archive read failed ({exc}); trying again")
            time.sleep(NOTES_CAPTURE_POLL_WAIT)


def notes_digest(section):
    return hashlib.sha256(section.encode("utf-8")).hexdigest()


def cmd_notes(args):
    from pathlib import Path
    from shelly_firmware import notes_summary
    from wayback_archive import available, auth_header, submit, CONFIRM_WAIT

    path = Path(args.notes)
    catalogue = json.loads(path.read_text())
    source = catalogue["sonoff"]
    if source["url"] != SONOFF_NOTES_URL:
        raise ValueError("unexpected Sonoff notes source")
    # Fetch and parse before changing any stored metadata. Refused access or a changed
    # vendor format fails visibly and retains the last verified sources and captures.
    try:
        html = fetch_notes_html(source["url"])
    except urllib.error.HTTPError as exc:
        if exc.code not in (403, 429):
            raise
        # The shop's host turns some hosted runners away. An old capture would hide
        # new notes, so only a recent one stands in for the page.
        print(f"Sonoff release notes: the vendor page answered HTTP {exc.code}")
        html = archived_notes_html(source["url"])
        if html is None:
            raise
    sections = parse_sonoff_notes(html)
    for version, section in sections.items():
        old = source["versions"].get(version)
        if old and old.get("wayback_ts"):
            continue
        summary, review = notes_summary(section)
        if review and re.search(r"known (?:issues|bugs)|system stability", section, re.I):
            summary, review = "General fixes; the vendor gives no further detail.", False
        source["versions"][version] = dict(summary=summary, review_required=review,
                                           section_sha256=notes_digest(section), wayback_ts="")

    def confirm():
        pending = {v: n for v, n in source["versions"].items() if not n["wayback_ts"]}
        if not pending:
            return
        stamp = available(source["url"])
        if not stamp:
            return
        try:
            archived = parse_sonoff_notes(fetch_notes_html(
                f"https://web.archive.org/web/{stamp}id_/" + source["url"]))
        except Exception as exc:
            print(f"Notes replay not confirmed ({type(exc).__name__}); retry next run")
            return
        for version, note in pending.items():
            if version in archived and notes_digest(archived[version]) == note["section_sha256"]:
                note["wayback_ts"] = stamp

    confirm()
    pending = [n for n in source["versions"].values() if not n["wayback_ts"]]
    _, authenticated = auth_header()
    if pending and authenticated:
        # This page changes in place. A year-old capture cannot preserve a newly added section.
        job, _response = submit(source["url"], freshness="1s")
        if job:
            time.sleep(CONFIRM_WAIT)
            confirm()
    path.write_text(json.dumps(catalogue, indent=2, ensure_ascii=False) + "\n")
    print(f"Sonoff release notes: {len(source['versions'])} versions; "
          f"{sum(not n['wayback_ts'] for n in source['versions'].values())} captures pending")
    return 0


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    sub = ap.add_subparsers(dest="cmd", required=True)

    probe = sub.add_parser("probe", help="check every URL and append availability")
    probe.add_argument("--history", required=True)
    probe.set_defaults(func=cmd_probe)

    discover = sub.add_parser("discover", help="search the CDN for new releases")
    discover.add_argument("--index-window", type=int, default=DISCOVER_INDEX_WINDOW)
    discover.add_argument("--minor-window", type=int, default=DISCOVER_MINOR_WINDOW)
    discover.add_argument("--json", help="write findings to JSON")
    discover.add_argument("--apply", action="store_true")
    discover.set_defaults(func=cmd_discover)

    notes = sub.add_parser("notes", help="maintain vendor release notes and confirmed captures")
    notes.add_argument("--notes", required=True)
    notes.set_defaults(func=cmd_notes)

    args = ap.parse_args()
    sys.exit(args.func(args))


if __name__ == "__main__":
    main()
