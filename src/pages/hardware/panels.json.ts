// The hardware catalogue as data, generated from the panel pages at build time, in the published
// directory where the Worker reads its other build facts. See catalogueJson in
// src/hardware/catalogue.mjs.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { catalogueJson } from '../../hardware/catalogue.mjs';

export const GET: APIRoute = async () => {
  const pages = (await getCollection('docs', (e) => e.id.startsWith('hardware/panels/'))).map(
    (e) => ({ slug: e.id, data: e.data as Record<string, unknown> }),
  );
  return new Response(JSON.stringify(catalogueJson(pages), null, 2) + '\n', {
    headers: { 'content-type': 'application/json' },
  });
};
