import hashlib
import io
import json
import os
import pathlib
import ssl
import tempfile
import unittest
from types import SimpleNamespace
from unittest import mock

import shelly_firmware as shelly
import wayback_archive


class ShellyTlsTrustTest(unittest.TestCase):
    EXPECTED_CA_SHA256 = "5a7ee2faf82bd43beef6581f48bbd4a134456488a7904eec52a15c572f53093e"

    def test_vendor_ca_is_the_reviewed_allterco_trust_anchor(self):
        pem = shelly._SHELLY_CA.read_text()
        self.assertEqual(1, pem.count("-----BEGIN CERTIFICATE-----"))
        der = ssl.PEM_cert_to_DER_cert(pem)
        self.assertEqual(self.EXPECTED_CA_SHA256, hashlib.sha256(der).hexdigest())

        cert = ssl._ssl._test_decode_cert(str(shelly._SHELLY_CA))
        self.assertEqual(cert["subject"], cert["issuer"])
        self.assertEqual(((('organizationName', 'Allterco'),),), cert["subject"])
        self.assertEqual("Aug  2 12:03:41 2030 GMT", cert["notAfter"])

    def test_vendor_ca_extends_a_strict_default_context(self):
        self.assertIs(ssl.CERT_REQUIRED, shelly._SSL_CONTEXT.verify_mode)
        self.assertTrue(shelly._SSL_CONTEXT.check_hostname)
        trusted = {
            hashlib.sha256(cert).hexdigest()
            for cert in shelly._SSL_CONTEXT.get_ca_certs(binary_form=True)
        }
        self.assertIn(self.EXPECTED_CA_SHA256, trusted)


class ShellyFirmwareValidationTest(unittest.TestCase):
    def setUp(self):
        self.tempdir = tempfile.TemporaryDirectory()
        self.addCleanup(self.tempdir.cleanup)
        self.dat = pathlib.Path(self.tempdir.name) / "firmware.dat"
        self.output = pathlib.Path(self.tempdir.name) / "github-output"
        self.args = SimpleNamespace(dat=str(self.dat))

    @staticmethod
    def manifest(track="WallDisplay", version="2.8.0", build_id="20260716-120000/2.8.0-deadbeef"):
        return {
            "stable": {
                "version": version,
                "build_id": build_id,
                "url": f"https://fwcdn.shelly.cloud/gen2-ntest/{track}/" + "a" * 64,
            }
        }

    def run_probe(self, manifests, head_result=123):
        def fetch(url):
            track = next(track for track, manifest_url in shelly.MANIFESTS.items() if url == manifest_url)
            result = manifests.get(track, self.manifest(track=track))
            if isinstance(result, Exception):
                raise result
            return result

        with mock.patch.object(shelly, "fetch_manifest", side_effect=fetch), \
                mock.patch.object(shelly, "head_size", side_effect=(
                    head_result if isinstance(head_result, Exception) else None
                ), return_value=(head_result if not isinstance(head_result, Exception) else None)) as head, \
                mock.patch.dict(os.environ, {"GITHUB_OUTPUT": str(self.output)}):
            result = shelly.cmd_probe(self.args)
        return result, head

    def manifests_with_beta(self):
        manifests = {}
        for track in shelly.MANIFESTS:
            manifest = self.manifest(track=track)
            manifest["beta"] = {
                "version": "2.9.0-beta1",
                "build_id": "20261011-120000/2.9.0-beta1-deadbeef",
                "url": f"https://fwcdn.shelly.cloud/gen2-ntest/{track}/" + "b" * 64,
            }
            manifests[track] = manifest
        return manifests

    def test_probe_preserves_stable_and_beta_for_both_tracks(self):
        manifests = self.manifests_with_beta()
        result, head = self.run_probe(manifests)

        self.assertEqual(0, result)
        rows = shelly.load_dat(self.dat)
        expected = {
            (track, release["version"], release["build_id"], release["url"])
            for track, manifest in manifests.items()
            for release in manifest.values()
        }
        self.assertEqual(expected, {
            (row["track"], row["version"], row["build_id"], row["cdn_url"])
            for row in rows
        })
        self.assertEqual(4, head.call_count)
        self.assertTrue(all(row["bytes"] == 123 and row["wayback_ts"] == "" for row in rows))
        self.assertIn("has_pending=true", self.output.read_text().splitlines())
        self.assertIn("new_versions=" + " ".join(
            f"{track}/{release['version']}"
            for track, manifest in manifests.items()
            for release in manifest.values()
        ), self.output.read_text().splitlines())

        result, head = self.run_probe(manifests)
        self.assertEqual(0, result)
        head.assert_not_called()
        self.assertEqual(rows, shelly.load_dat(self.dat))

    def test_probe_accepts_absent_or_null_optional_beta(self):
        manifests = {track: self.manifest(track=track) for track in shelly.MANIFESTS}
        manifests["WallDisplayV2"]["beta"] = None

        result, head = self.run_probe(manifests)

        self.assertEqual(0, result)
        self.assertEqual(2, head.call_count)
        self.assertEqual(2, len(shelly.load_dat(self.dat)))

    def test_invalid_beta_leaves_existing_history_and_outputs_unchanged(self):
        invalid = ({}, "2.9.0-beta1", {"version": "2.9.0-beta1"}, {
            "version": "2.9.0-beta1", "url": "https://evil.example/firmware",
        }, {"version": "2.9.0-beta1\nforged=true"})
        for track in shelly.MANIFESTS:
            for beta in invalid:
                with self.subTest(track=track, beta=beta):
                    self.dat.write_text("# existing history\n")
                    self.output.write_text("existing=value\n")
                    manifests = self.manifests_with_beta()
                    manifests[track]["beta"] = beta

                    result, head = self.run_probe(manifests)

                    self.assertEqual(1, result)
                    head.assert_not_called()
                    self.assertEqual("# existing history\n", self.dat.read_text())
                    self.assertEqual("existing=value\n", self.output.read_text())

    def test_verify_checks_stable_and_beta_for_both_tracks(self):
        manifests = self.manifests_with_beta()
        with mock.patch.object(shelly, "fetch_manifest", side_effect=manifests.values()), \
                mock.patch.object(shelly, "head_size", return_value=123) as head:
            result = shelly.cmd_verify(SimpleNamespace())

        self.assertEqual(0, result)
        self.assertEqual({
            (track, release["url"])
            for track, manifest in manifests.items()
            for release in manifest.values()
        }, {call.args for call in head.call_args_list})
        self.assertEqual(4, head.call_count)
        self.assertFalse(self.dat.exists())
        self.assertFalse(self.output.exists())

    def test_verify_beta_cdn_failure_returns_nonzero(self):
        manifests = self.manifests_with_beta()

        def head_result(track, url):
            if url == manifests[track]["beta"]["url"]:
                raise OSError("beta CDN TLS failure")
            return 123

        with mock.patch.object(shelly, "fetch_manifest", side_effect=manifests.values()), \
                mock.patch.object(shelly, "head_size", side_effect=head_result):
            result = shelly.cmd_verify(SimpleNamespace())

        self.assertEqual(1, result)
        self.assertFalse(self.dat.exists())
        self.assertFalse(self.output.exists())

    def test_verify_invalid_beta_fails_before_any_cdn_requests(self):
        manifests = self.manifests_with_beta()
        manifests["WallDisplayV2"]["beta"] = {}
        with mock.patch.object(shelly, "fetch_manifest", side_effect=manifests.values()), \
                mock.patch.object(shelly, "head_size", return_value=123) as head:
            result = shelly.cmd_verify(SimpleNamespace())

        self.assertEqual(1, result)
        head.assert_not_called()

    def test_valid_manifest_is_persisted_and_outputs_are_single_line(self):
        result, head = self.run_probe({})
        self.assertEqual(0, result)
        self.assertEqual(2, head.call_count)
        rows = shelly.load_dat(self.dat)
        self.assertEqual({"WallDisplay", "WallDisplayV2"}, {row["track"] for row in rows})
        outputs = self.output.read_text().splitlines()
        self.assertIn("has_new=true", outputs)
        self.assertTrue(next(line for line in outputs if line.startswith("new_versions=")))

    def test_hostile_manifest_fields_fail_before_head_or_persistence(self):
        hostile = (
            self.manifest(version='2.8.0$(touch /tmp/pwned)'),
            self.manifest(version="2.8.0\nforged=true"),
            self.manifest(build_id="build|forged"),
            {"stable": {"version": "2.8.0", "build_id": "build", "url": "http://fwcdn.shelly.cloud/a"}},
            {"stable": {"version": "2.8.0", "build_id": "build", "url": "https://evil.example/firmware"}},
            {"stable": {"version": "2.8.0", "build_id": "build", "url": "https://fwcdn.shelly.cloud/gen2-ntest/WallDisplayV2/abc"}},
        )
        for manifest in hostile:
            with self.subTest(manifest=manifest):
                self.dat.unlink(missing_ok=True)
                self.output.unlink(missing_ok=True)
                result, head = self.run_probe({"WallDisplay": manifest})
                self.assertEqual(1, result)
                head.assert_not_called()
                self.assertFalse(self.dat.exists())

    def test_all_manifest_fetches_failing_returns_nonzero_without_persistence(self):
        failures = {
            track: OSError(f"{track} unavailable")
            for track in shelly.MANIFESTS
        }

        result, head = self.run_probe(failures)

        self.assertEqual(1, result)
        head.assert_not_called()
        self.assertFalse(self.dat.exists())
        self.assertFalse(self.output.exists())

    def test_new_version_cdn_failure_returns_nonzero_without_persistence(self):
        result, head = self.run_probe({}, OSError("CDN TLS failure"))

        self.assertEqual(1, result)
        self.assertEqual(1, head.call_count)
        self.assertFalse(self.dat.exists())
        self.assertFalse(self.output.exists())

    def test_read_only_verify_always_heads_every_current_cdn_object(self):
        manifests = {
            track: self.manifest(track=track, version="2.7.1")
            for track in shelly.MANIFESTS
        }

        def fetch(url):
            track = next(track for track, manifest_url in shelly.MANIFESTS.items() if url == manifest_url)
            return manifests[track]

        with mock.patch.object(shelly, "fetch_manifest", side_effect=fetch) as fetcher, \
                mock.patch.object(shelly, "head_size", return_value=123) as head:
            result = shelly.cmd_verify(SimpleNamespace())

        self.assertEqual(0, result)
        self.assertEqual(2, fetcher.call_count)
        self.assertEqual(2, head.call_count)

    def test_read_only_verify_fails_when_a_cdn_tls_check_fails(self):
        with mock.patch.object(shelly, "fetch_manifest", side_effect=(
                self.manifest(track="WallDisplay"),
                self.manifest(track="WallDisplayV2"),
            )), mock.patch.object(
                shelly, "head_size", side_effect=(OSError("CDN TLS failure"), 123),
            ) as head:
            result = shelly.cmd_verify(SimpleNamespace())

        self.assertEqual(1, result)
        self.assertEqual(2, head.call_count)

    def test_one_manifest_fetch_failing_does_not_persist_successful_track(self):
        manifests = {
            "WallDisplay": self.manifest(track="WallDisplay", version="2.8.1"),
            "WallDisplayV2": OSError("WallDisplayV2 unavailable"),
        }

        result, head = self.run_probe(manifests)

        self.assertEqual(1, result)
        head.assert_not_called()
        self.assertFalse(self.dat.exists())
        self.assertFalse(self.output.exists())

    def test_github_output_rejects_newlines(self):
        with self.assertRaises(ValueError):
            shelly.gha_output("new_versions", "safe\nforged=true")

    def test_shelly_network_calls_use_vendor_trust_context(self):
        manifest_response = mock.MagicMock()
        manifest_response.__enter__.return_value = io.StringIO(json.dumps(self.manifest()))
        with mock.patch.object(
                shelly.urllib.request, "urlopen", return_value=manifest_response) as open_url:
            shelly.fetch_manifest(shelly.MANIFESTS["WallDisplay"])
        self.assertIs(shelly._SSL_CONTEXT, open_url.call_args.kwargs["context"])

        cdn_url = self.manifest()["stable"]["url"]
        head_response = mock.MagicMock()
        head_response.__enter__.return_value.headers = {"Content-Length": "123"}
        head_response.__enter__.return_value.geturl.return_value = cdn_url
        with mock.patch.object(
                shelly.urllib.request, "urlopen", return_value=head_response) as open_url:
            self.assertEqual(123, shelly.head_size("WallDisplay", cdn_url))
        self.assertIs(shelly._SSL_CONTEXT, open_url.call_args.kwargs["context"])

    def test_workflow_does_not_interpolate_manifest_output_into_shell_source(self):
        # Source-text reason: Actions expressions are expanded before Bash runs;
        # this workflow wiring cannot be exercised safely in the unit harness.
        workflow = pathlib.Path(__file__).parents[2] / ".github/workflows/shelly-firmware-monitor.yml"
        text = workflow.read_text()
        self.assertIn("NEW_VERSIONS: ${{ steps.probe.outputs.new_versions }}", text)
        run_script = text.split("- name: Open/update pull request with the firmware index", 1)[1]
        self.assertNotIn('${{ steps.probe.outputs.new_versions }}', run_script.split("run: |", 1)[1])
        self.assertIn('if [ -n "$NEW_VERSIONS" ]', run_script)

    def test_manual_verification_job_cannot_publish(self):
        # Source-text reason: job permissions and secret exposure are defined
        # only in the Actions YAML, outside the Python command's behavior.
        workflow = pathlib.Path(__file__).parents[2] / ".github/workflows/shelly-firmware-monitor.yml"
        text = workflow.read_text()
        self.assertIn("default: verify", text)
        verify_job = text.split("  verify:\n", 1)[1].split("  monitor:\n", 1)[0]
        self.assertIn("contents: read", verify_job)
        self.assertIn("persist-credentials: false", verify_job)
        self.assertIn("Verify Shelly manifests and TLS trust", verify_job)
        self.assertIn("shelly_firmware.py verify", verify_job)
        self.assertNotIn("secrets.", verify_job)
        self.assertNotIn("gh api", verify_job)
        self.assertNotIn("git push", verify_job)

        monitor = text.split("  monitor:\n", 1)[1]
        self.assertIn("if: github.event_name == 'schedule' || inputs.mode == 'update'", monitor)


class ShellyArchiveConfirmationTest(unittest.TestCase):
    def test_only_successful_real_capture_is_persisted_by_archive_command(self):
        valid = {"available": True, "status": "200", "timestamp": "20261014000000"}
        snapshots = [
            (valid, valid["timestamp"]),
            ({**valid, "status": 200}, valid["timestamp"]),
            ({**valid, "timestamp": "20240229010203"}, "20240229010203"),
            ({**valid, "status": "404"}, ""),
            ({**valid, "status": None}, ""),
            ({**valid, "available": False}, ""),
            ({**valid, "available": 1}, ""),
            ({**valid, "available": "true"}, ""),
            ({"timestamp": valid["timestamp"]}, ""),
            (None, ""),
            ([valid], ""),
        ]
        for timestamp in ("20260231000000", "20260229000000", "20261301000000",
                          "20261000235959", "20261014240000", "20261014006000",
                          "20261014000060", "00001014000000", "2026101400000",
                          "２０２６１０１４００００００", 20261014000000, None):
            snapshots.append(({**valid, "timestamp": timestamp}, ""))
        cases = [({"archived_snapshots": {"closest": snap}}, expected)
                 for snap, expected in snapshots]
        cases.extend((response, "") for response in (None, [], {},
                     {"archived_snapshots": []}, {"archived_snapshots": None}))
        for response, expected in cases:
            for after_submit in (False, True):
                with self.subTest(response=response, after_submit=after_submit), \
                        tempfile.TemporaryDirectory() as tmp:
                    dat = pathlib.Path(tmp) / "firmware.dat"
                    entry = {"track": "WallDisplay", "version": "2.8.0", "build_id": "build",
                             "bytes": 123, "discovered": "2026-10-14", "wayback_ts": "",
                             "cdn_url": "https://fwcdn.shelly.cloud/gen2-ntest/WallDisplay/fixture"}
                    confirmed = {**entry, "version": "2.7.0", "wayback_ts": "20260901000000",
                                 "cdn_url": entry["cdn_url"] + "-confirmed"}
                    shelly.save_dat(dat, [entry, confirmed])
                    payload = json.dumps(response)
                    replies = [io.StringIO("{}") if after_submit else io.StringIO(payload),
                               io.StringIO(payload)]
                    with mock.patch.dict(os.environ, {"WAYBACK_S3": "fixture:fixture"}), \
                            mock.patch.object(shelly, "urlopen", side_effect=replies), \
                            mock.patch.object(shelly, "spn_submit", return_value=("accepted-job", {})) as submit, \
                            mock.patch.object(wayback_archive, "capture_range", return_value=(b"PK\x03\x04", 123)), \
                            mock.patch.object(shelly.time, "sleep"):
                        self.assertEqual(0, shelly.cmd_archive(SimpleNamespace(dat=str(dat))))
                    stored = {e["version"]: e["wayback_ts"] for e in shelly.load_dat(dat)}
                    self.assertEqual({entry["version"]: expected,
                                      confirmed["version"]: confirmed["wayback_ts"]}, stored)
                    if expected and not after_submit:
                        submit.assert_not_called()
                    else:
                        submit.assert_called_once_with(entry["cdn_url"], "LOW fixture:fixture")

    def test_timestamp_is_written_only_when_the_archived_size_matches(self):
        stamp = "20261014000000"
        for total, expected in ((123, stamp), (99, ""), (TimeoutError("no answer"), "")):
            for after_submit in (False, True):
                with self.subTest(total=total, after_submit=after_submit), tempfile.TemporaryDirectory() as tmp:
                    dat = pathlib.Path(tmp) / "firmware.dat"
                    shelly.save_dat(dat, [{
                        "track": "WallDisplay", "version": "2.8.0", "build_id": "build", "bytes": 123,
                        "discovered": "2026-10-14", "wayback_ts": "",
                        "cdn_url": "https://fwcdn.shelly.cloud/gen2-ntest/WallDisplay/fixture"}])
                    answer = {"side_effect": total} if isinstance(total, Exception) else {
                        "return_value": (b"PK\x03\x04", total)}
                    with mock.patch.dict(os.environ, {"WAYBACK_S3": "fixture:fixture"}), \
                            mock.patch.object(shelly, "spn_available",
                                              side_effect=[None if after_submit else stamp, stamp]), \
                            mock.patch.object(shelly, "spn_submit", return_value=("job", {})), \
                            mock.patch.object(wayback_archive, "capture_range", **answer), \
                            mock.patch.object(shelly.time, "sleep"):
                        self.assertEqual(0, shelly.cmd_archive(SimpleNamespace(dat=str(dat))))
                    self.assertEqual(expected, shelly.load_dat(dat)[0]["wayback_ts"])


if __name__ == "__main__":
    unittest.main()
