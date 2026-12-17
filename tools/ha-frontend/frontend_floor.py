"""Track the browser floor of Home Assistant's modern frontend.

Each frontend release decides in `hass_frontend/index.html` whether a browser
gets the modern build or the legacy (ES5) one: an `isModern` user-agent test
generated from the release's browserslist, plus feature checks. This reads that
test from the frontend each Home Assistant Core stable release pins, works out
the lowest engine version it admits, and keeps the result in
`frontend-floor.json`, which the website renders.

The regular expression is machine-generated and changes shape between releases,
so it is never decoded by hand: it is run against realistic user agents for
each engine and version, and the lowest version it admits is the floor.

    python tools/ha-frontend/frontend_floor.py update --data tools/ha-frontend/frontend-floor.json

Exits nonzero when a new release's frontend yields no floor, so a format change
upstream fails the monitor instead of reporting nothing new.
"""

import argparse
import json
import re
import struct
import sys
import urllib.request
import zlib
from pathlib import Path

PYPI = "https://pypi.org/pypi/{}/json"
CORE_MANIFEST = (
    "https://raw.githubusercontent.com/home-assistant/core/{}/"
    "homeassistant/components/frontend/manifest.json"
)
USER_AGENT = "panel-assistant-frontend-floor"
TIMEOUT = 60
# Core releases before this are not tracked: the table covers what owners run.
FIRST_CORE = (2025, 1, 0)

STABLE_CORE = re.compile(r"^(\d{4})\.(\d+)\.(\d+)$")
PIN = re.compile(r"home-assistant-frontend==([0-9.]+)$")
IS_MODERN = re.compile(r"isModern=/(.+?)/\.test\(navigator\.userAgent\)((?:&&[^<;]+?)?)(?=</script>|;)", re.S)
FEATURE = re.compile(r'"(\w+)"\s*in\s*[\w.]+')

# One realistic user agent per engine. Each isolates the token it measures: the
# others carry version 1, so a match can only come from the engine under test.
ENGINES = {
    "chromium": "Mozilla/5.0 (Linux; Android 10; K; wv) AppleWebKit/537.36 (KHTML, like Gecko) "
    "Version/4.0 Chrome/{v}.0.0.0 Mobile Safari/537.36",
    "firefox": "Mozilla/5.0 (Android 10; Mobile; rv:{v}.0) Gecko/{v}.0 Firefox/{v}.0",
    "edge": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) "
    "Chrome/1.0.0.0 Safari/537.36 Edg/{v}.0.0.0",
    "opera": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) "
    "Chrome/1.0.0.0 Safari/537.36 OPR/{v}.0.0.0",
    "samsung": "Mozilla/5.0 (Linux; Android 10; SM-T500) AppleWebKit/537.36 (KHTML, like Gecko) "
    "SamsungBrowser/{v}.0 Chrome/1.0.0.0 Safari/537.36",
    "safari": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 "
    "(KHTML, like Gecko) Version/{v} Safari/605.1.15",
    "ios": "Mozilla/5.0 (iPhone; CPU iPhone OS {u} like Mac OS X) AppleWebKit/605.1.15 "
    "(KHTML, like Gecko) Version/{v} Mobile/15E148 Safari/604.1",
}
REQUIRED_ENGINES = ("chromium", "firefox")
INTEGER_RANGE = range(1, 1000)
DOTTED_RANGE = [(major, minor) for major in range(5, 60) for minor in range(10)]


class FloorError(Exception):
    """The release's index.html has no floor this tool can read."""


def core_key(version):
    match = STABLE_CORE.match(version)
    return tuple(int(part) for part in match.groups()) if match else None


def frontend_key(version):
    return tuple(int(part) for part in version.split("."))


def _lowest(matches, candidates):
    """The first candidate that matches, provided every later one does too."""
    hits = [matches(c) for c in candidates]
    if True not in hits:
        return None
    first = hits.index(True)
    if first == 0:
        raise FloorError("the user-agent test admits the lowest probe, so another token matched")
    if not all(hits[first:]):
        raise FloorError("the user-agent test is not monotonic in the version")
    return candidates[first]


def parse_floor(html):
    """The lowest version of each engine the modern build admits, and extra checks."""
    match = IS_MODERN.search(html)
    if not match:
        raise FloorError("no isModern user-agent test")
    expression, tail = match.group(1), match.group(2)
    try:
        test = re.compile(expression)
    except re.error as error:
        raise FloorError(f"the isModern expression does not compile: {error}") from error
    floor = {}
    for engine, template in ENGINES.items():
        if "{u}" in template:
            found = _lowest(
                lambda mv: bool(test.search(template.format(u=f"{mv[0]}_{mv[1]}", v=f"{mv[0]}.{mv[1]}"))),
                DOTTED_RANGE,
            )
        elif engine == "safari":
            found = _lowest(lambda mv: bool(test.search(template.format(v=f"{mv[0]}.{mv[1]}"))), DOTTED_RANGE)
        else:
            found = _lowest(lambda v: bool(test.search(template.format(v=v))), list(INTEGER_RANGE))
        if found is None and engine in REQUIRED_ENGINES:
            raise FloorError(f"the isModern test admits no {engine} version")
        floor[engine] = f"{found[0]}.{found[1]}" if isinstance(found, tuple) else found
    if re.sub(r"&&", "", FEATURE.sub("", tail)).strip():
        raise FloorError(f"the isModern test has a condition this tool cannot read: {tail}")
    return {"modern": floor, "requires": FEATURE.findall(tail), "expression": expression}


def _get(url, headers=None, method="GET"):
    request = urllib.request.Request(url, headers={"User-Agent": USER_AGENT, **(headers or {})}, method=method)
    with urllib.request.urlopen(request, timeout=TIMEOUT) as response:
        return response.read(), response.headers


def read_zip_member(url, name):
    """One file from a remote ZIP, fetched with range requests (wheels are ~120 MB)."""
    _, headers = _get(url, method="HEAD")
    size = int(headers["Content-Length"])

    def span(start, end):
        body, _ = _get(url, {"Range": f"bytes={start}-{end}"})
        if len(body) != end - start + 1:
            raise FloorError(f"range request to {url} returned {len(body)} bytes")
        return body

    tail = span(max(0, size - 65557), size - 1)
    end = tail.rfind(b"PK\x05\x06")
    if end < 0:
        raise FloorError(f"{url} has no ZIP end record")
    directory_size, directory_offset = struct.unpack("<II", tail[end + 12 : end + 20])
    directory = span(directory_offset, directory_offset + directory_size - 1)
    position = 0
    while position < len(directory):
        fields = struct.unpack("<IHHHHHHIIIHHHHHII", directory[position : position + 46])
        method, compressed, name_len, extra_len, comment_len, header_offset = (
            fields[4], fields[8], fields[10], fields[11], fields[12], fields[16])
        member = directory[position + 46 : position + 46 + name_len].decode()
        position += 46 + name_len + extra_len + comment_len
        if member != name:
            continue
        local = span(header_offset, header_offset + 29)
        local_name, local_extra = struct.unpack("<HH", local[26:30])
        start = header_offset + 30 + local_name + local_extra
        data = span(start, start + compressed - 1)
        if method == 8:
            data = zlib.decompress(data, -15)
        elif method != 0:
            raise FloorError(f"{name} uses ZIP method {method}")
        return data.decode()
    raise FloorError(f"{url} has no {name}")


def frontend_wheel(frontend_releases, version):
    for item in frontend_releases.get(version, []):
        if item["packagetype"] == "bdist_wheel":
            return item["url"], item["upload_time"][:10]
    raise FloorError(f"home-assistant-frontend {version} has no wheel on PyPI")


def core_pin(version):
    body, _ = _get(CORE_MANIFEST.format(version))
    for requirement in json.loads(body)["requirements"]:
        match = PIN.match(requirement)
        if match:
            return match.group(1)
    raise FloorError(f"Core {version} pins no home-assistant-frontend")


def update(data, core_versions, frontend_releases, pin=core_pin, fetch=read_zip_member):
    """Add every tracked Core release missing from data, and the frontend it pins."""
    core = dict((row["core"], row["frontend"]) for row in data.get("core", []))
    frontends = dict(data.get("frontends", {}))
    tracked = sorted((v for v in core_versions if core_key(v) and core_key(v) >= FIRST_CORE), key=core_key)
    if not tracked:
        raise FloorError("PyPI lists no tracked Core stable release")
    added = []
    for version in tracked:
        if version not in core:
            core[version] = pin(version)
            added.append(version)
        frontend = core[version]
        if frontend not in frontends:
            url, published = frontend_wheel(frontend_releases, frontend)
            frontends[frontend] = {"published": published, **parse_floor(fetch(url, "hass_frontend/index.html"))}
    data = {
        "note": data.get("note", ""),
        "core": [{"core": v, "frontend": core[v]} for v in sorted(core, key=core_key, reverse=True)],
        "frontends": {v: frontends[v] for v in sorted(frontends, key=frontend_key, reverse=True)},
    }
    return data, added


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    sub = parser.add_subparsers(dest="command", required=True)
    run = sub.add_parser("update", help="add new Core releases and their frontend floors")
    run.add_argument("--data", required=True, type=Path)
    run.add_argument("--github-output", type=Path, help="write found=/versions= for Actions")
    args = parser.parse_args(argv)

    data = json.loads(args.data.read_text()) if args.data.exists() else {}
    core_versions = list(json.loads(_get(PYPI.format("homeassistant"))[0])["releases"])
    frontend_releases = json.loads(_get(PYPI.format("home-assistant-frontend"))[0])["releases"]
    try:
        data, added = update(data, core_versions, frontend_releases)
    except FloorError as error:
        print(f"::error::{error}", file=sys.stderr)
        return 1
    args.data.write_text(json.dumps(data, indent=2) + "\n")
    newest = data["core"][0]
    floor = data["frontends"][newest["frontend"]]["modern"]
    print(f"Core {newest['core']} (frontend {newest['frontend']}): Chromium {floor['chromium']}, "
          f"Firefox {floor['firefox']}; {len(added)} Core release(s) added: {', '.join(added) or 'none'}")
    if args.github_output:
        with args.github_output.open("a") as out:
            out.write(f"found={'true' if added else 'false'}\nversions={' '.join(added)}\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())
