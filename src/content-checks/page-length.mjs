// Reports how long each English page is: words, note and warning boxes, sentences over 20 words
// and paragraphs over three sentences. A report for writers; it never fails a build.
//   node src/content-checks/page-length.mjs [page or folder ...]
import { readFileSync } from 'node:fs';
import { globSync } from 'tinyglobby';
import { locales } from '../locales.mjs';

const root = 'src/content/docs';
const translated = Object.keys(locales).filter((key) => key !== 'root');

export function measure(source) {
  const text = source
    .replace(/^---\n[\s\S]*?\n---\n/, '')
    .replace(/```[\s\S]*?```/g, '\n\n')
    .replace(/^(import|export) .*$/gm, '')
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
    .split('<!--')
    .map((part, index) => (index === 0 ? part : part.split('-->').slice(1).join('-->')))
    .join('');
  const boxes =
    (text.match(/^\s*:::(note|tip|caution|danger)/gm) ?? []).length +
    (text.match(/<Aside\b/g) ?? []).length;
  const plain = text
    .replace(/^\s*:::(?:\w+(?:\[([^\]]*)\])?)?.*$/gm, '\n$1\n')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[*_`]/g, '');
  const words = (value) => value.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
  // Headings and table cells count as words, not as sentences.
  const blocks = plain
    .split(/\n\s*\n|\n(?=\s*(?:[-*+]|\d+\.|#|\|)\s?)/)
    .map((block) => block.trim())
    .filter((block) => block && !/^[#|]/.test(block));
  const sentences = blocks.map((block) =>
    block.split(/(?<=[.!?:])\s+(?=[\p{Lu}\p{N}"“])/u).filter((sentence) => words(sentence) > 0),
  );
  return {
    words: words(plain),
    boxes,
    long: sentences.flat().filter((sentence) => words(sentence) > 20).length,
    paragraphs: sentences.filter((paragraph) => paragraph.length > 3).length,
  };
}

if (process.argv[1]?.endsWith('page-length.mjs')) {
  const only = process.argv.slice(2);
  const rows = globSync('**/[^_]*.{md,mdx}', { cwd: root })
    .filter((file) => !translated.includes(file.split('/')[0]))
    .filter((file) => !only.length || only.some((path) => file.startsWith(path)))
    .map((file) => ({ file, ...measure(readFileSync(`${root}/${file}`, 'utf8')) }))
    .sort((a, b) => b.words - a.words);
  const row = (words, boxes, long, paragraphs, file) =>
    console.log(
      `${String(words).padStart(6)} ${String(boxes).padStart(5)} ${String(long).padStart(8)} ${String(paragraphs).padStart(10)}  ${file}`,
    );
  row('words', 'boxes', '>20 word', '>3 sent.', 'page');
  for (const page of rows) row(page.words, page.boxes, page.long, page.paragraphs, page.file);
  const sum = (key) => rows.reduce((total, page) => total + page[key], 0);
  row(sum('words'), sum('boxes'), sum('long'), sum('paragraphs'), `${rows.length} pages`);
}
