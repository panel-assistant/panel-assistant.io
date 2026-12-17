"""Tests for the frontend floor monitor against real index.html excerpts."""

import json
import sys
import unittest
from pathlib import Path

HERE = Path(__file__).parent
sys.path.insert(0, str(HERE))

import frontend_floor as ff  # noqa: E402


def fixture(version):
    return (HERE / "fixtures" / f"index-{version}.html").read_text()


class ParseFloor(unittest.TestCase):
    # The three change points recorded by hand on 2026-12-16, before this monitor existed.
    def test_recorded_change_points(self):
        for version, chromium, firefox in (
            ("20260826.7", 129, 131),
            ("20261028.4", 131, 133),
            ("20261125.5", 132, 134),
        ):
            floor = ff.parse_floor(fixture(version))
            self.assertEqual((floor["modern"]["chromium"], floor["modern"]["firefox"]), (chromium, firefox), version)
            self.assertEqual(floor["requires"], ["findLast"], version)

    def test_other_engines_of_the_2026_12_frontend(self):
        modern = ff.parse_floor(fixture("20261125.5"))["modern"]
        self.assertEqual(modern["safari"], "18.2")
        self.assertEqual(modern["ios"], "18.2")
        self.assertEqual((modern["edge"], modern["opera"], modern["samsung"]), (132, 116, 28))

    def test_a_floor_that_skips_versions_is_still_its_lowest_match(self):
        # Until 2026.9 the expression admitted Chrome 109, then 110 and up.
        self.assertEqual(ff.parse_floor(fixture("20250109.2"))["modern"]["chromium"], 109)

    def test_a_page_without_the_test_has_no_floor(self):
        with self.assertRaises(ff.FloorError):
            ff.parse_floor("<script>window.latestJS=!0</script>")

    def test_a_test_that_admits_every_version_is_refused(self):
        html = "<script>isModern=/Chrom(ium|e)\\/\\d+|Firefox\\/\\d+/.test(navigator.userAgent)</script>"
        with self.assertRaises(ff.FloorError):
            ff.parse_floor(html)

    def test_an_extra_condition_it_cannot_read_is_refused(self):
        html = fixture("20261125.5").replace('"findLast"in Array.prototype', '"findLast"in Array.prototype&&false')
        self.assertIn("&&false", html)
        with self.assertRaises(ff.FloorError):
            ff.parse_floor(html)

    def test_a_test_with_a_gap_above_the_floor_is_refused(self):
        html = (
            "<script>isModern=/Chrom(ium|e)\\/(12\\d|14\\d)\\.|Firefox\\/(13\\d)\\./"
            ".test(navigator.userAgent)</script>"
        )
        with self.assertRaises(ff.FloorError):
            ff.parse_floor(html)


class Update(unittest.TestCase):
    PINS = {"2025.12.0": "20251203.0", "2026.12.0": "20261125.4", "2026.12.2": "20261125.5"}
    PAGES = {"20251203.0": "20250109.2", "20261125.4": "20261125.5", "20261125.5": "20261125.5"}

    def releases(self):
        return {v: [{"packagetype": "bdist_wheel", "url": v, "upload_time": "2026-12-04T12:00:00"}] for v in self.PAGES}

    def run_update(self, data, core_versions, html=None):
        calls = []

        def pin(version):
            calls.append(version)
            return self.PINS[version]

        html = html or (lambda url: fixture(self.PAGES[url]))
        return ff.update(data, core_versions, self.releases(), pin=pin, fetch=lambda url, _: html(url)), calls

    def test_newest_first_with_real_version_order(self):
        (data, added), _ = self.run_update({}, ["2026.12.2", "2025.12.0", "2026.12.0", "2024.12.5", "2026.12.0b3"])
        self.assertEqual([row["core"] for row in data["core"]], ["2026.12.2", "2026.12.0", "2025.12.0"])
        self.assertEqual(added, ["2025.12.0", "2026.12.0", "2026.12.2"])
        self.assertEqual(list(data["frontends"]), ["20261125.5", "20261125.4", "20251203.0"])

    def test_known_releases_are_not_fetched_again(self):
        (first, _), _ = self.run_update({}, ["2026.12.0"])
        (second, added), calls = self.run_update(json.loads(json.dumps(first)), ["2026.12.0", "2026.12.2"])
        self.assertEqual(calls, ["2026.12.2"])
        self.assertEqual(added, ["2026.12.2"])

    def test_newest_release_without_a_floor_fails(self):
        def html(url):
            return "<script>window.latestJS=!0</script>" if url == "20261125.5" else fixture(self.PAGES[url])

        with self.assertRaises(ff.FloorError):
            self.run_update({}, ["2026.12.0", "2026.12.2"], html=html)

    def test_committed_data_is_current_with_its_own_fixtures(self):
        data = json.loads((HERE / "frontend-floor.json").read_text())
        self.assertEqual(data["frontends"]["20261125.5"]["modern"]["chromium"], 132)
        for row in data["core"]:
            self.assertIn(row["frontend"], data["frontends"], row["core"])


if __name__ == "__main__":
    unittest.main()
