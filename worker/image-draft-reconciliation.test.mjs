import { test } from 'node:test';
import assert from 'node:assert/strict';
import { reconcileDraft } from '../src/image-admin/merge.js';

const draft = () => ({
  revision: 'base',
  models: [
    {
      id: 'vendor/panel',
      title: 'Panel',
      heroImageId: 'front',
      images: [
        {
          id: 'front',
          credit: 'Original',
          alt: 'Front',
          source: { notes: 'Source' },
          original: { sha256: 'master' },
        },
        { id: 'rear', credit: 'Rear credit', alt: 'Rear' },
      ],
    },
  ],
});
const image = (library) => library.models[0].images[0];

test('credit edits reconcile with newer metadata, additions and image order without mutating drafts', () => {
  const base = draft(),
    local = structuredClone(base),
    saved = structuredClone(base);
  image(local).credit = 'New credit';
  image(saved).source.notes = 'New source notes';
  saved.models[0].images.reverse();
  saved.models[0].images.push({ id: 'pcb', credit: 'Technical photo' });
  saved.models.push({ id: 'vendor/other', title: 'Other', images: [] });
  saved.models[0].heroImageId = null;
  saved.revision = 'latest';
  const inputs = structuredClone([base, local, saved]);
  const result = reconcileDraft(base, local, saved);
  assert.deepEqual(result.conflicts, []);
  assert.equal(result.library.revision, 'latest');
  assert.deepEqual(
    result.library.models[0].images.map((entry) => entry.id),
    ['rear', 'front', 'pcb'],
  );
  assert.equal(result.library.models[0].images[1].credit, 'New credit');
  assert.equal(result.library.models[0].images[1].source.notes, 'New source notes');
  assert.equal(result.library.models[0].heroImageId, null);
  assert.equal(result.library.models[1].id, 'vendor/other');
  assert.deepEqual([base, local, saved], inputs);
});

test('divergent credit edits refuse reconciliation and identify the field', () => {
  const base = draft(),
    local = structuredClone(base),
    saved = structuredClone(base);
  image(local).credit = 'Our credit';
  image(saved).credit = 'Their credit';
  const result = reconcileDraft(base, local, saved);
  assert.equal(result.library, undefined);
  assert.match(result.conflicts[0], /front.*credit/);
  assert.equal(image(local).credit, 'Our credit');
  assert.equal(image(saved).credit, 'Their credit');
});

test('identical concurrent credit edits converge', () => {
  const base = draft(),
    local = structuredClone(base),
    saved = structuredClone(base);
  image(local).credit = image(saved).credit = 'Agreed credit';
  assert.equal(image(reconcileDraft(base, local, saved).library).credit, 'Agreed credit');
});

for (const side of ['local', 'saved']) {
  test(`image deletion on ${side} conflicts with an edit by the other writer`, () => {
    const base = draft(),
      local = structuredClone(base),
      saved = structuredClone(base);
    const removed = side === 'local' ? local : saved;
    const edited = side === 'local' ? saved : local;
    removed.models[0].images.shift();
    image(edited).credit = 'Edited';
    assert.equal(reconcileDraft(base, local, saved).library, undefined);
  });
}

test('model deletion cannot silently discard a local credit edit', () => {
  const base = draft(),
    local = structuredClone(base),
    saved = structuredClone(base);
  image(local).credit = 'Edited';
  saved.models = [];
  assert.equal(reconcileDraft(base, local, saved).library, undefined);
});

test('competing membership or order changes refuse instead of guessing order', () => {
  const base = draft(),
    local = structuredClone(base),
    saved = structuredClone(base);
  local.models[0].images.push({ id: 'ours' });
  saved.models[0].images.push({ id: 'theirs' });
  const result = reconcileDraft(base, local, saved);
  assert.equal(result.library, undefined);
  assert.match(result.conflicts[0], /order or membership/);
});

const twoHeroes = () => {
  const base = draft();
  base.models[0].heroDarkImageId = 'rear';
  return base;
};

test('clearing a different hero in each of two tabs refuses instead of reporting a lost clear', () => {
  const base = twoHeroes(),
    local = structuredClone(base),
    saved = structuredClone(base);
  // The other tab cleared the light hero, leaving rear as the only hero.
  saved.models[0].heroImageId = 'rear';
  delete saved.models[0].heroDarkImageId;
  // This tab cleared the dark hero.
  delete local.models[0].heroDarkImageId;
  const result = reconcileDraft(base, local, saved);
  assert.equal(result.library, undefined);
  assert.deepEqual(result.conflicts, ['models / vendor/panel / heroes']);
});

test('heroes chosen in one tab merge whole with other edits from another tab', () => {
  const base = twoHeroes(),
    local = structuredClone(base),
    saved = structuredClone(base);
  // This tab swapped light and dark; the other edited a caption and left the heroes alone.
  local.models[0].heroImageId = 'rear';
  local.models[0].heroDarkImageId = 'front';
  image(saved).alt = 'New caption';
  let result = reconcileDraft(base, local, saved);
  assert.deepEqual(result.conflicts, []);
  assert.equal(result.library.models[0].heroImageId, 'rear');
  assert.equal(result.library.models[0].heroDarkImageId, 'front');
  assert.equal(image(result.library).alt, 'New caption');
  // The other way round: the saved clear survives a stale tab that only edited a caption.
  const stale = structuredClone(base);
  image(stale).alt = 'Stale caption';
  const cleared = structuredClone(base);
  delete cleared.models[0].heroDarkImageId;
  result = reconcileDraft(base, stale, cleared);
  assert.deepEqual(result.conflicts, []);
  assert.equal('heroDarkImageId' in result.library.models[0], false);
  assert.equal(result.library.models[0].heroImageId, 'front');
  // Both tabs making the same choice converge, and an older same-id draft reads as one hero.
  const legacy = structuredClone(base);
  legacy.models[0].heroDarkImageId = 'front';
  const single = structuredClone(base);
  delete single.models[0].heroDarkImageId;
  assert.deepEqual(reconcileDraft(base, legacy, single).conflicts, []);
});

test('icons merge as one choice, apart from the heroes', () => {
  const base = draft();
  base.models[0].iconImageId = 'front';
  base.models[0].iconDarkImageId = 'rear';
  const local = structuredClone(base),
    saved = structuredClone(base);
  saved.models[0].iconImageId = 'rear';
  delete saved.models[0].iconDarkImageId;
  delete local.models[0].iconDarkImageId;
  const result = reconcileDraft(base, local, saved);
  assert.equal(result.library, undefined);
  assert.deepEqual(result.conflicts, ['models / vendor/panel / icons']);
  // An icon swap in one tab and a hero choice in the other both survive.
  const icons = structuredClone(base),
    heroes = structuredClone(base);
  [icons.models[0].iconImageId, icons.models[0].iconDarkImageId] = ['rear', 'front'];
  heroes.models[0].heroDarkImageId = 'rear';
  const merged = reconcileDraft(base, icons, heroes);
  assert.deepEqual(merged.conflicts, []);
  assert.equal(merged.library.models[0].iconImageId, 'rear');
  assert.equal(merged.library.models[0].iconDarkImageId, 'front');
  assert.equal(merged.library.models[0].heroDarkImageId, 'rear');
});
