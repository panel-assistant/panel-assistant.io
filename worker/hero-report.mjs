// Prints, per home page hero candidate, how often it was shown, how often a hero button was
// pressed, and the rate, over the last week (or the number of days given).
// Needs CLOUDFLARE_API_TOKEN with Account Analytics Read and CLOUDFLARE_ACCOUNT_ID.
// Usage: node worker/hero-report.mjs [days] [--by-cut]
const token = process.env.CLOUDFLARE_API_TOKEN;
const account = process.env.CLOUDFLARE_ACCOUNT_ID;
const days = Math.max(1, Math.min(Number(process.argv[2]) || 7, 90));
const byCut = process.argv.includes('--by-cut');
if (!token || !account) {
  console.error('Set CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID.');
  process.exit(2);
}
// _sample_interval weights each row by how many events it stands for, so the sums stay right
// when the engine samples under load.
const sql = `
  SELECT blob1 AS candidate, blob2 AS event, blob3 AS cut, SUM(_sample_interval) AS n
  FROM panel_assistant_hero
  WHERE timestamp > NOW() - INTERVAL '${days}' DAY
  GROUP BY candidate, event, cut
  ORDER BY candidate`;
const response = await fetch(
  `https://api.cloudflare.com/client/v4/accounts/${account}/analytics_engine/sql`,
  { method: 'POST', headers: { authorization: `Bearer ${token}` }, body: sql },
);
if (!response.ok) {
  console.error(`query failed: ${response.status} ${await response.text()}`);
  process.exit(1);
}
const { data } = await response.json();
if (!data.length) {
  console.log(`no hero events in the last ${days} day(s)`);
  process.exit(0);
}
const rows = new Map();
for (const { candidate, event, cut, n } of data) {
  const key = byCut ? `${candidate} ${cut}` : candidate;
  const row = rows.get(key) ?? { shown: 0, pressed: 0 };
  row[event] = (row[event] ?? 0) + Number(n);
  rows.set(key, row);
}
console.table(
  Object.fromEntries(
    [...rows].map(([key, { shown, pressed }]) => [
      key,
      { shown, pressed, rate: shown ? `${((100 * pressed) / shown).toFixed(1)}%` : '-' },
    ]),
  ),
);
