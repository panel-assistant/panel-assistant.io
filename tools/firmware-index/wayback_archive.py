#!/usr/bin/env python3
"""Submit every indexed Sonoff firmware URL to the Wayback Machine.

The CoolKit OTA CDN can disappear or be refactored at any time, taking the
firmware with it. This preserves a copy in the Internet Archive:

Every indexed Sonoff URL is submitted to Save Page Now, newest-first, so
current builds are preserved before the long tail. Shelly archives through its
own monitor because its CDN replaces old objects when a new release ships.

Save Page Now throttles to ~12 active captures per account and runs them
asynchronously, so submissions are **paced into waves** (submit a batch, wait for
it to drain, submit the next) rather than fired all at once and bounced. Status
is confirmed via the **availability API** (the job-status endpoint reports
pending/gateway-timeout long after the file is actually stored). Firmware URLs are
immutable, so each is archived once and recorded in the state file; later runs
only chase stragglers. A capture is recorded only when the archived copy is as
large as the index says the file is.

Auth is required: Save Page Now rejects anonymous API calls. Set the WAYBACK_S3
env var to "accesskey:secret" (free archive.org account, then S3 keys at
https://archive.org/account/s3.php). Without it the script skips cleanly.

Usage:
  python wayback_archive.py --state wayback.json [--max N]
                            [--wave-size N] [--drain-wait S] [--workers N]
                            [--urls-json JSON]  # bounded manual public Meta CDN URLs
                            [--shelly-notes-commit SHA]  # one pinned Shelly vendor README
"""

import argparse
import datetime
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
from concurrent.futures import ThreadPoolExecutor

from firmware_index import all_url_sizes, apk_url, diff_url, full_url, load_devices, vkey
from secure_urlopen import urlopen

SAVE = "https://web.archive.org/save"
AVAIL = "https://archive.org/wayback/available"
REPLAY = "https://web.archive.org/web"
REPLAY_TIMEOUT = 90          # the first byte of a large capture can take about a minute
FILE_FRESHNESS = "365d"      # server-side: skip re-capture if archived within a year
WAVE_SIZE = 8                # submissions per wave (SPN active-capture cap ~12)
DRAIN_WAIT = 75              # seconds between waves, to let captures finish + free slots
CONFIRM_WAIT = 120           # seconds before confirming this run's submissions
CONFIRM_WORKERS = 16
_lock = threading.Lock()


def auth_header():
    key = os.environ.get("WAYBACK_S3", "").strip()
    return ({"Authorization": f"LOW {key}"}, True) if key else ({}, False)


def _read(req):
    try:
        with urlopen(req, timeout=60) as r:
            raw = r.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as e:
        raw = e.read().decode("utf-8", "replace") if e.fp else ""
    except Exception as e:  # noqa: BLE001 — network flake; caller retries next run
        return {"status": "error", "exc": str(e)}
    try:
        return json.loads(raw)
    except json.JSONDecodeError:
        return {"status": "error", "raw": raw[:200]}


def submit(url, *, freshness=FILE_FRESHNESS):
    """Fire a Save Page Now capture. Returns (job_id_or_None, raw_response)."""
    hdr, _ = auth_header()
    hdr.update({
        "Accept": "application/json",
        "Content-Type": "application/x-www-form-urlencoded",
        "User-Agent": "ha-paneld-firmware-archiver",
    })
    fields = {"url": url, "skip_first_archive": "1", "if_not_archived_within": freshness}
    body = urllib.parse.urlencode(fields).encode()
    resp = _read(urllib.request.Request(SAVE, data=body, headers=hdr, method="POST"))
    return resp.get("job_id"), resp


def available(url):
    """Return the snapshot timestamp if the URL is in the Wayback Machine, else None."""
    # A pre-submission miss can be cached. Ask for the closest capture to now so
    # confirmation does not reuse that empty result after Save Page Now finishes.
    q = AVAIL + "?" + urllib.parse.urlencode({
        "url": url,
        "timestamp": datetime.datetime.now(datetime.timezone.utc).strftime("%Y%m%d%H%M%S"),
    })
    try:
        with urlopen(q, timeout=30) as r:
            d = json.load(r)
    except Exception:  # noqa: BLE001
        return None
    snapshots = d.get("archived_snapshots") if isinstance(d, dict) else None
    snap = snapshots.get("closest") if isinstance(snapshots, dict) else None
    if not isinstance(snap, dict) or snap.get("available") is not True or str(snap.get("status")) != "200":
        return None
    timestamp = snap.get("timestamp")
    if not isinstance(timestamp, str) or not re.fullmatch(r"[0-9]{14}", timestamp):
        return None
    try:
        datetime.datetime.strptime(timestamp, "%Y%m%d%H%M%S")
    except ValueError:
        return None
    return timestamp


def capture_range(url, timestamp):
    """Read the first four archived bytes of one capture. Returns (bytes, total size).

    Raises OSError or HTTPException when the archive does not serve that capture.
    """
    prefix = f"{REPLAY}/{timestamp}id_/"
    req = urllib.request.Request(prefix + url, headers={
        "Range": "bytes=0-3", "User-Agent": "ha-paneld-firmware-archiver"})
    with urlopen(req, timeout=REPLAY_TIMEOUT) as r:
        if not r.geturl().startswith(prefix):
            raise OSError("redirected to a different capture")
        total = re.fullmatch(r"bytes 0-[0-9]+/([0-9]+)", r.headers.get("Content-Range") or "")
        if r.status != 206 or not total:
            raise OSError(f"no byte range in the answer (HTTP {r.status})")
        return r.read(4), int(total[1])


def capture_complete(url, timestamp, size):
    """Whether a capture may be recorded: its size matches, or no size is known."""
    if not size:
        return True
    try:
        _, total = capture_range(url, timestamp)
    except (OSError, http.client.HTTPException) as e:
        print(f"  size not checked (retry next run): {url} ({e})", file=sys.stderr)
        return False
    if total != size:
        print(f"  WARN: capture {timestamp} not recorded, {total} bytes instead of {size}: {url}",
              file=sys.stderr)
    return total == size


def load_state(path):
    try:
        with open(path) as fh:
            s = json.load(fh)
    except (FileNotFoundError, json.JSONDecodeError):
        s = {}
    s.setdefault("files", {})
    return s


def save_state(path, s):
    with _lock:
        with open(path, "w") as fh:
            json.dump(s, fh, indent=1, sort_keys=True)


def confirm_batch(state, path, urls, sizes):
    """Mark every URL with a complete capture as archived. Returns count."""
    files = state["files"]
    hits = 0

    def check(u):
        return u, available(u)

    with ThreadPoolExecutor(max_workers=CONFIRM_WORKERS) as ex:
        for u, ts in ex.map(check, urls):
            if ts and capture_complete(u, ts, sizes.get(u)):
                files[u] = {"ts": int(time.time()), "wb": ts}
                if u in sizes:
                    files[u]["bytes"] = sizes[u]
                hits += 1
    if hits:
        save_state(path, state)
    return hits


def priority_urls(devices):
    """Newest / highest-value first, so current builds are preserved before the long tail."""
    out = []
    for d in devices:
        for ver, idx, fn, _sz in sorted(d["fulls"], key=lambda x: vkey(x[0]), reverse=True):
            out.append(full_url(d, idx, fn))
        for to, frm, idx, _sz in sorted(d["diffs"], key=lambda x: (vkey(x[0]), vkey(x[1])), reverse=True):
            out.append(diff_url(d, idx, frm, to))
        for ver, idx, _sz in sorted(d["apks"], key=lambda x: vkey(x[0]), reverse=True):
            out.append(apk_url(d, idx, ver))
    seen, res = set(), []
    for u in out:
        if u not in seen:
            seen.add(u)
            res.append(u)
    return res


def manual_urls(value):
    """Validate a bounded manual public Meta CDN capture list, preserving order."""
    try:
        urls = json.loads(value)
    except (ValueError, TypeError):
        raise argparse.ArgumentTypeError("manual URLs must be a JSON array") from None
    if not isinstance(urls, list) or not 1 <= len(urls) <= 10:
        raise argparse.ArgumentTypeError("manual URLs must contain 1 to 10 URLs")
    forbidden = {
        "access_token", "refresh_token", "id_token", "bearer_token", "token",
        "authorization", "auth", "api_key", "apikey", "client_secret",
        "client_id", "password", "passwd", "credential", "credentials",
    }
    for url in urls:
        try:
            if not isinstance(url, str) or any(c.isspace() or ord(c) < 32 or ord(c) == 127 for c in url):
                raise ValueError
            parsed = urllib.parse.urlsplit(url)
            host = parsed.hostname or ""
            keys = [key.lower() for key, _ in urllib.parse.parse_qsl(parsed.query, keep_blank_values=True)]
            if (parsed.scheme != "https" or not host.endswith(".fbcdn.net")
                    or not re.fullmatch(r"[a-z0-9.-]+", host)
                    or any(not label or label.startswith("-") or label.endswith("-") for label in host.split("."))
                    or parsed.username is not None or parsed.password is not None
                    or parsed.port not in (None, 443) or parsed.fragment
                    or any(key in forbidden or "oauth" in key for key in keys)):
                raise ValueError
        except (ValueError, TypeError):
            # Do not echo rejected input: it may contain credentials.
            raise argparse.ArgumentTypeError("manual URLs must be public HTTPS fbcdn.net assets without credentials") from None
    return list(dict.fromkeys(urls))


def archive_progress(urls, files):
    """Return current-index archived and pending counts, ignoring stale state entries."""
    archived = sum(1 for url in urls if url in files)
    return archived, len(urls) - archived


def notes_commit(value):
    if not re.fullmatch(r"[a-f0-9]{40}", value):
        raise argparse.ArgumentTypeError("notes commit must be a full lowercase Git commit SHA")
    return value


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--state", required=True)
    ap.add_argument("--urls-json", type=manual_urls, help="manually capture only these public Meta CDN URLs (JSON array, maximum 10)")
    ap.add_argument("--shelly-notes-commit", type=notes_commit, help="capture only this immutable vendor README and raw file")
    ap.add_argument("--max", type=int, default=0, help="cap captures submitted per run (0 = all)")
    ap.add_argument("--workers", type=int, default=6, help="concurrent submissions within a wave")
    ap.add_argument("--wave-size", type=int, default=WAVE_SIZE)
    ap.add_argument("--drain-wait", type=int, default=DRAIN_WAIT)
    ap.add_argument("--confirm-wait", type=int, default=CONFIRM_WAIT)
    args = ap.parse_args()

    _, authed = auth_header()
    if not authed:
        print("WAYBACK_S3 secret not set — skipping (Save Page Now requires authentication).")
        print("Create a free archive.org account, generate S3 keys at")
        print("https://archive.org/account/s3.php, and add them as the WAYBACK_S3 Actions")
        print("secret in the form  accesskey:secret  to enable archiving.")
        return 0

    state = load_state(args.state)
    files = state["files"]
    sizes = {}  # only indexed firmware has a known size
    if args.shelly_notes_commit:
        commit = args.shelly_notes_commit
        urls = [f"https://github.com/ShellyGroup/Wall-Display-Changelog/blob/{commit}/README.md",
                f"https://raw.githubusercontent.com/ShellyGroup/Wall-Display-Changelog/{commit}/README.md"]
    elif args.urls_json is not None:
        urls = args.urls_json
    else:
        devices = load_devices()
        urls, sizes = priority_urls(devices), all_url_sizes(devices)

    # Pass A — confirm anything already archived (catches prior runs' async completions).
    got = confirm_batch(state, args.state, [u for u in urls if u not in files], sizes)
    archived, _remaining = archive_progress(urls, files)
    print(f"confirmed {got} already-archived; {archived}/{len(urls)} done")

    # Pass B — fire captures newest-first, paced into waves to respect SPN's active cap.
    todo = [u for u in urls if u not in files]
    if args.max > 0:
        todo = todo[:args.max]

    def fire(u):
        jid, info = submit(u)
        if not jid:
            print(f"  defer (retry next run): {u} ({info.get('status_ext') or info.get('status')})", file=sys.stderr)
        return u, bool(jid)

    submitted = []
    waves = [todo[i:i + args.wave_size] for i in range(0, len(todo), args.wave_size)]
    for wi, wave in enumerate(waves, 1):
        accepted = 0
        with ThreadPoolExecutor(max_workers=args.workers) as ex:
            for u, ok in ex.map(fire, wave):
                if ok:
                    submitted.append(u)
                    accepted += 1
        print(f"  wave {wi}/{len(waves)}: {accepted}/{len(wave)} accepted")
        if wi < len(waves):
            time.sleep(args.drain_wait)
    print(f"submitted {len(submitted)}/{len(todo)} captures across {len(waves)} wave(s)")

    # Pass C — let them settle, then confirm this run's submissions.
    if submitted:
        time.sleep(args.confirm_wait)
        got = confirm_batch(state, args.state, submitted, sizes)
        print(f"confirmed {got}/{len(submitted)} of this run's submissions")

    save_state(args.state, state)
    archived, remaining = archive_progress(urls, files)
    print(f"TOTAL: {archived}/{len(urls)} firmware URLs archived"
          + (f"; {remaining} still pending (will confirm next run)" if remaining else " — complete"))
    return 0


if __name__ == "__main__":
    sys.exit(main())
