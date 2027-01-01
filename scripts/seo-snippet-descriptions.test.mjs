import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

import { getContrastById } from '../src/contrast-catalog.js';

const SNIPPETS = [
  {
    slug: 'cap-vs-cup',
    title: 'Cap vs Cup Pronunciation: /æ/ vs /ʌ/ Practice | Soundwise',
    description: 'Listen to “cap” /kæp/ and “cup” /kʌp/. Then try a free listening exercise in your browser and choose the word you hear.',
  },
  {
    slug: 'three-vs-tree',
    title: 'Three vs Tree Pronunciation: /θr/ vs /tr/ Practice | Soundwise',
    description: 'Was that “three” or “tree”? Play both words, listen for /θr/ against /tr/ at the start, then check your ear with a short listen-and-choose exercise.',
  },
];

function contentsOf(html, attribute) {
  return [...html.matchAll(new RegExp(`<meta\\s+${attribute}\\s+content="([^"]*)"`, 'gu'))]
    .map((match) => match[1]);
}

for (const { slug, title, description } of SNIPPETS) {
  const html = fs.readFileSync(`content/pairs/${slug}/index.html`, 'utf8');

  test(`${slug}: one title, and search and social descriptions agree`, () => {
    assert.deepEqual([...html.matchAll(/<title>([^<]*)<\/title>/gu)].map((match) => match[1]), [title]);
    for (const attribute of [
      'name="description"',
      'property="og:description"',
      'name="twitter:description"',
    ]) {
      assert.deepEqual(contentsOf(html, attribute), [description], attribute);
    }
  });

  test(`${slug}: the page delivers the audio and exercise the description promises`, () => {
    const contrast = getContrastById(slug);

    assert.ok(contrast);
    assert.ok(html.includes(`data-exercise data-contrast="${slug}"`));
    for (const word of contrast.words) {
      assert.ok(description.includes(`“${word.text}”`));
      assert.ok(fs.existsSync(`public/audio/words/${word.text}.m4a`), word.text);
    }
  });
}
