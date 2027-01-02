#!/usr/bin/env python3

import base64
import contextlib
import hashlib
import http.client
import io
import json
import os
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
import urllib.error
import urllib.parse
import urllib.request

import wayback_archive
from secure_urlopen import SameOriginRedirectHandler


class ArchiveProgressTest(unittest.TestCase):
    def test_ignores_stale_state_entries(self):
        urls = ["https://example.test/current-a", "https://example.test/current-b"]
        files = {
            "https://example.test/current-a": {"wb": "20260701000000"},
            "https://example.test/removed": {"wb": "20260601000000"},
        }

        self.assertEqual(wayback_archive.archive_progress(urls, files), (1, 1))

    def test_reports_complete_only_when_every_current_url_is_archived(self):
        urls = ["https://example.test/a", "https://example.test/b"]
        files = {url: {"wb": "20260701000000"} for url in urls}

        self.assertEqual(wayback_archive.archive_progress(urls, files), (2, 0))


class ManualCaptureTest(unittest.TestCase):
    def run_archive(self, extra, available=None):
        submitted = []
        with tempfile.TemporaryDirectory() as tmp:
            state = Path(tmp) / "state.json"
            with (patch.dict(os.environ, {"WAYBACK_S3": "fixture:fixture"}),
                  patch("sys.argv", ["wayback_archive.py", "--state", str(state), "--confirm-wait", "0", *extra]),
                  patch.object(wayback_archive, "available", side_effect=available or (lambda url: None)),
                  patch.object(wayback_archive, "submit", side_effect=lambda url: (submitted.append(url) or "job", {})),
                  patch.object(wayback_archive, "outcome", return_value="success"),
                  patch.object(wayback_archive, "load_devices", return_value=[]),
                  patch.object(wayback_archive, "priority_urls", return_value=["https://example.test/sonoff.zip"]),
                  contextlib.redirect_stdout(io.StringIO())):
                self.assertEqual(0, wayback_archive.main())
            return submitted, json.loads(state.read_text())

    def test_manual_captures_only_requested_urls_deduplicated_with_max(self):
        urls = ["https://cdn.fbcdn.net/a.zip?sig=fixture", "https://cdn.fbcdn.net/a.zip?sig=fixture", "https://cdn.fbcdn.net/b.zip"]
        submitted, state = self.run_archive(["--urls-json", json.dumps(urls), "--max", "1"])
        self.assertEqual(submitted, urls[:1])
        self.assertEqual(state["files"], {})  # Accepted jobs are still pending.

    def test_manual_capture_confirmation_uses_existing_state_path(self):
        url = "https://cdn.fbcdn.net/a.zip"
        submitted, state = self.run_archive(["--urls-json", json.dumps([url])], available=lambda _: "20261014000000")
        self.assertEqual(submitted, [])
        self.assertEqual(state["files"][url]["wb"], "20261014000000")

    def capture(self, answers):
        """Run a manual capture of three files against a scripted service. Returns (requests, output)."""
        urls = [f"https://cdn.fbcdn.net/{name}.zip" for name in "abc"]
        requests, out = [], io.StringIO()

        def reply(request, timeout):
            requests.append("save" if request.data else request.full_url.rsplit("/", 1)[1])
            answer = answers.pop(0)
            if isinstance(answer, Exception):
                raise answer
            return io.BytesIO(json.dumps(answer).encode())
        with (tempfile.TemporaryDirectory() as tmp, patch.dict(os.environ, {"WAYBACK_S3": "fixture:fixture"}),
              patch("sys.argv", ["wayback_archive.py", "--state", f"{tmp}/state.json", "--confirm-wait", "0",
                                 "--urls-json", json.dumps(urls)]),
              patch.object(wayback_archive, "available", return_value=None),
              patch.object(wayback_archive, "urlopen", side_effect=reply),
              patch.object(wayback_archive, "JOB_POLL", 0), contextlib.redirect_stdout(out)):
            self.assertEqual(wayback_archive.main(), 0)
        self.assertNotIn("fixture", out.getvalue())
        return requests, out.getvalue()

    def test_manual_captures_run_one_at_a_time_and_report_each_result(self):
        requests, out = self.capture([
            {"job_id": "j1"}, {"status": "pending"}, {"status": "error"}, {"status": "success"},
            {"job_id": "j2"}, {"status": "error", "status_ext": "error:soft-time-limit-exceeded"},
            {"job_id": "j3"},
            {"status": "success", "timestamp": "20270102025000", "original_url": "https://cdn.fbcdn.net/c.zip"}])
        self.assertEqual(requests, ["save", "j1", "j1", "j1", "save", "j2", "save", "j3"])
        self.assertIn("1/3: success: /a.zip", out)
        self.assertIn("2/3: error:soft-time-limit-exceeded: /b.zip", out)
        self.assertIn("3/3: success: /c.zip", out)
        self.assertIn("captured 20270102025000: https://cdn.fbcdn.net/c.zip", out)

    def test_an_unanswered_submission_says_why(self):
        _, out = self.capture([TimeoutError("timed out"), {"message": "busy"}, {}])
        self.assertIn("1/3: timed out: /a.zip", out)
        self.assertIn("2/3: busy: /b.zip", out)
        self.assertIn("3/3: no answer: /c.zip", out)

    def test_manual_captures_stop_at_the_daily_allowance(self):
        for limit in ([{"status": "error", "status_ext": "error:max-daily-bandwidth"}],
                      [{"job_id": "j1"}, {"status": "error", "status_ext": "error:max-daily-bandwidth"}]):
            requests, out = self.capture(list(limit))
            self.assertEqual(requests.count("save"), 1)
            self.assertIn("error:max-daily-bandwidth", out)

    def test_default_keeps_indexed_sonoff_capture(self):
        submitted, _ = self.run_archive([])
        self.assertEqual(submitted, ["https://example.test/sonoff.zip"])

    def test_rejects_invalid_or_credential_bearing_manual_input_before_submission(self):
        invalid = [
            "not json", "{}", "[]", json.dumps(["https://cdn.fbcdn.net/a"] * 11),
            *[json.dumps([url]) for url in [
                None, "http://cdn.fbcdn.net/a", "https://fbcdn.net/a", "https://127.0.0.1/a",
                "https://drive.google.com/a", "https://graph.facebook.com/a",
                "https://cdn.fbcdn.net.evil.test/a", "https://user:pass@cdn.fbcdn.net/a",
                "https://cdn.fbcdn.net:80/a", "https://cdn.fbcdn.net/a#secret",
                "https://cdn.fbcdn.net/a?access_token=fixture", "https://cdn.fbcdn.net/a?ACCESS%5FTOKEN=fixture",
                "https://cdn.fbcdn.net/a?oauth_token=fixture", "https://cdn.fbcdn.net/a?client_secret=fixture",
                "https://cdn.fbcdn.net/a?api_key=fixture", "https://cdn.fbcdn.net/a?refresh_token=fixture",
                "https://cdn.fbcdn.net/a\ncredential", "https://cdn.fbcdn.net/a?token=fixture",
            ]],
        ]
        with tempfile.TemporaryDirectory() as tmp:
            for value in invalid:
                with self.subTest(value=value), patch.object(wayback_archive, "submit") as submit:
                    with (patch("sys.argv", ["wayback_archive.py", "--state", str(Path(tmp) / "state.json"), "--urls-json", value]),
                          contextlib.redirect_stderr(io.StringIO()), self.assertRaises(SystemExit) as error):
                        wayback_archive.main()
                    self.assertEqual(error.exception.code, 2)
                    submit.assert_not_called()


class FakeReply(io.BytesIO):
    """One archive answer, as urlopen returns it."""

    def __init__(self, body, url="", status=200, total=None):
        super().__init__(body)
        self.url, self.status = url, status
        self.headers = {} if total is None else {"Content-Range": f"bytes 0-3/{total}"}

    def geturl(self):
        return self.url


class CaptureSizeTest(unittest.TestCase):
    URL = "https://example.test/sonoff.zip"
    STAMP = "20261014000000"

    def confirm(self, reply, sizes):
        """Confirm one available capture; reply is the archive's answer to the range request."""
        self.requests = []

        def urlopen(request, *, timeout):
            self.requests.append((request.full_url, request.get_header("Range"), timeout))
            if isinstance(reply, Exception):
                raise reply
            return reply

        state, self.err = {"files": {}}, io.StringIO()
        with (tempfile.TemporaryDirectory() as tmp,
              patch.object(wayback_archive, "available", return_value=self.STAMP),
              patch.object(wayback_archive, "urlopen", side_effect=urlopen),
              contextlib.redirect_stderr(self.err)):
            wayback_archive.confirm_batch(state, str(Path(tmp) / "state.json"), [self.URL], sizes)
        return state["files"]

    def reply(self, total=1000, stamp=STAMP, status=206):
        return FakeReply(b"PK\x03\x04", f"https://web.archive.org/web/{stamp}id_/{self.URL}", status, total)

    def test_matching_size_is_recorded_with_its_bytes(self):
        entry = self.confirm(self.reply(), {self.URL: 1000})[self.URL]
        self.assertEqual((self.STAMP, 1000), (entry["wb"], entry["bytes"]))
        self.assertEqual(
            [(f"https://web.archive.org/web/{self.STAMP}id_/{self.URL}", "bytes=0-3", 90)], self.requests)

    def test_different_size_is_not_recorded_and_warns(self):
        self.assertEqual({}, self.confirm(self.reply(total=999), {self.URL: 1000}))
        self.assertIn("WARN", self.err.getvalue())

    def test_no_usable_answer_leaves_the_url_pending(self):
        for reply in (TimeoutError("timed out"),
                      urllib.error.HTTPError(self.URL, 429, "Too Many Requests", {}, None),
                      http.client.BadStatusLine(""),
                      self.reply(status=200),
                      self.reply(stamp="20250101000000")):
            with self.subTest(reply=reply):
                self.assertEqual({}, self.confirm(reply, {self.URL: 1000}))
                self.assertNotIn("WARN", self.err.getvalue())

    def test_unknown_size_is_recorded_without_a_range_request(self):
        entry = self.confirm(AssertionError("unexpected request"), {})[self.URL]
        self.assertEqual(self.STAMP, entry["wb"])
        self.assertNotIn("bytes", entry)
        self.assertEqual([], self.requests)

    def test_default_run_checks_indexed_sizes(self):
        device = {"channel": "fixture", "diffsuffix": "", "apkfmt": "app",
                  "fulls": [("1.0.0", "1", "fixture.zip", 1000)], "diffs": [], "apks": []}
        with (tempfile.TemporaryDirectory() as tmp,
              patch.dict(os.environ, {"WAYBACK_S3": "fixture:fixture"}),
              patch("sys.argv", ["wayback_archive.py", "--state", f"{tmp}/state.json", "--confirm-wait", "0"]),
              patch.object(wayback_archive, "load_devices", return_value=[device]),
              patch.object(wayback_archive, "available", return_value=self.STAMP),
              patch.object(wayback_archive, "submit", return_value=("job", {})),
              patch.object(wayback_archive, "capture_range", return_value=(b"PK\x03\x04", 999)),
              contextlib.redirect_stdout(io.StringIO()), contextlib.redirect_stderr(io.StringIO())):
            self.assertEqual(0, wayback_archive.main())
            self.assertEqual({}, json.loads(Path(tmp, "state.json").read_text())["files"])


class PortalProofTest(unittest.TestCase):
    ORIGINAL = "https://cdn.fbcdn.net/a.zip?x=1&oh=00_AQ&y=2"
    STAMP = "20261014195712"
    BODY = b"PK\x03\x04 firmware"
    SHA1 = hashlib.sha1(BODY).hexdigest()
    DIGEST = base64.b32encode(hashlib.sha1(BODY).digest()).decode()
    HEADER = ["timestamp", "original", "mimetype", "statuscode", "digest"]
    ROW = [STAMP, ORIGINAL, "application/zip", "200", DIGEST]

    def builds(self, count=1, **changes):
        link = f"https://web.archive.org/web/{self.STAMP}/{self.ORIGINAL}"
        return {"aloha_prod": {"builds": [{"version": str(n), "bytes": 1000, "sha1": self.SHA1,
                                           "archive": {"url": link}, **changes} for n in range(count)]}}

    def prove(self, families, rows=(ROW,), head=b"PK\x03\x04", total=1000, stamp=STAMP, refusals=(), refuse_all=False):
        """Run the command without a secret; the archive answers with these index rows and this range."""
        self.requests, self.sleeps = [], []
        refusals = list(refusals)

        def urlopen(request, *, timeout):
            url = urllib.parse.urlsplit(request.full_url)
            self.requests.append(url.path)
            if refusals or refuse_all:
                headers = {"Retry-After": "7" if refuse_all else refusals.pop(0)}
                raise urllib.error.HTTPError(request.full_url, 429, "Too Many Requests", headers, None)
            if url.path == "/cdx/search/cdx":
                query = dict(urllib.parse.parse_qsl(url.query))
                self.assertEqual((self.ORIGINAL, self.STAMP, self.STAMP),
                                 (query["url"], query["from"], query["to"]))
                return FakeReply(json.dumps([self.HEADER, *rows] if rows else []).encode())
            self.assertEqual("bytes=0-3", request.get_header("Range"))
            return FakeReply(head, f"https://web.archive.org/web/{stamp}id_/{self.ORIGINAL}", 206, total)

        out = io.StringIO()
        with (tempfile.TemporaryDirectory() as tmp,
              patch.dict(os.environ),
              patch.object(wayback_archive, "urlopen", side_effect=urlopen),
              patch.object(wayback_archive, "submit") as submit,
              patch.object(wayback_archive.time, "sleep", side_effect=self.sleeps.append),
              contextlib.redirect_stdout(out), contextlib.redirect_stderr(io.StringIO())):
            os.environ.pop("WAYBACK_S3", None)
            path = Path(tmp) / "portal.json"
            path.write_text(json.dumps({"families": families}))
            with patch("sys.argv", ["wayback_archive.py", "--prove-portal", str(path)]):
                code = wayback_archive.main()
        submit.assert_not_called()
        return code, [json.loads(line) for line in out.getvalue().splitlines()]

    def test_matching_capture_passes(self):
        code, [row] = self.prove(self.builds())
        self.assertEqual(0, code)
        self.assertEqual((True, True, "zip", 1000, self.DIGEST),
                         (row["ok"], row["digest_matches"], row["range"], row["total"], row["digest"]))
        self.assertIsInstance(row["first_byte_seconds"], float)

    def test_family_without_builds_or_sha1_passes_with_unknown_digest(self):
        code, [row] = self.prove({"ripley": {
            "version": "1", "bytes": 1000,
            "archiveUrl": f"https://web.archive.org/web/{self.STAMP}/{self.ORIGINAL}"}})
        self.assertEqual((0, True, None), (code, row["ok"], row["digest_matches"]))

    def test_failed_checks_exit_nonzero(self):
        def changed(index, value):
            return [[*self.ROW[:index], value, *self.ROW[index + 1:]]]

        cases = {
            "digest": {"rows": changed(4, "A" * 32)},
            "no row": {"rows": []},
            "other timestamp": {"rows": changed(0, "20250101000000")},
            "other original": {"rows": changed(1, self.ORIGINAL + "3")},
            "status": {"rows": changed(3, "404")},
            "revisit": {"rows": changed(2, "warc/revisit")},
            "size": {"total": 999},
            "not a zip": {"head": b"<htm"},
            "redirect": {"stamp": "20250101000000"},
        }
        for name, answer in cases.items():
            with self.subTest(name):
                code, [row] = self.prove(self.builds(), **answer)
                self.assertEqual((1, False), (code, row["ok"]))
                if name == "digest":
                    self.assertIs(False, row["digest_matches"])

    def test_one_failure_fails_the_run_and_nothing_listed_is_not_a_pass(self):
        families = self.builds()
        families["terry_prod"] = self.builds(bytes=5)["aloha_prod"]
        code, rows = self.prove(families)
        self.assertEqual((1, [True, False]), (code, [row["ok"] for row in rows]))
        self.assertEqual((1, []), self.prove({"ripley": {"version": "1", "bytes": 5}}))

    def test_rate_limit_waits_as_told_then_continues(self):
        code, _ = self.prove(self.builds(), refusals=["42"])
        self.assertEqual(0, code)
        self.assertIn(42, self.sleeps)

    def test_lasting_rate_limit_is_reported_and_no_further_builds_are_requested(self):
        code, rows = self.prove(self.builds(2), refuse_all=True)
        self.assertEqual((1, 3), (code, len(self.requests)))
        self.assertIn("429", rows[0]["error"])
        self.assertIn("not checked", rows[1]["error"])

    def test_long_retry_after_is_not_cut_short(self):
        code, _ = self.prove(self.builds(), refusals=["86400"])
        self.assertEqual((1, 1), (code, len(self.requests)))


class AvailabilityTest(unittest.TestCase):
    def test_only_successful_available_snapshot_is_confirmed(self):
        valid = {"available": True, "status": "200", "timestamp": "20261014000000"}
        cases = [
            (valid, "20261014000000"),
            ({**valid, "status": 200}, "20261014000000"),
            ({**valid, "available": False}, None),
            ({**valid, "status": "403"}, None),
            ({**valid, "status": "404"}, None),
            ({**valid, "timestamp": "20260231000000"}, None),
            ({**valid, "timestamp": "123"}, None),
            ({"timestamp": "20261014000000"}, None),
            (None, None),
        ]
        for snapshot, expected in cases:
            with self.subTest(snapshot=snapshot):
                response = io.StringIO(json.dumps({"archived_snapshots": {"closest": snapshot}}))
                with patch.object(wayback_archive, "urlopen", return_value=response):
                    self.assertEqual(wayback_archive.available("https://cdn.fbcdn.net/a.zip"), expected)


class CredentialRedirectTest(unittest.TestCase):
    def redirect(self, destination):
        request = urllib.request.Request(
            "https://web.archive.org/save",
            headers={"Authorization": "LOW secret"},
        )
        return SameOriginRedirectHandler().redirect_request(
            request, None, 302, "Found", {}, destination
        )

    def test_preserves_authorization_for_same_origin_https_redirect(self):
        redirected = self.redirect("https://web.archive.org/save/status")
        self.assertEqual("LOW secret", redirected.get_header("Authorization"))

    def test_strips_authorization_for_cross_origin_redirect(self):
        redirected = self.redirect("https://attacker.example/capture")
        self.assertIsNone(redirected.get_header("Authorization"))

    def test_refuses_https_downgrade(self):
        with self.assertRaises(urllib.error.HTTPError):
            self.redirect("http://web.archive.org/save/status")


if __name__ == "__main__":
    unittest.main()
