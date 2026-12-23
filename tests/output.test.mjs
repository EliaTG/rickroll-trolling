import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

test('preserves the portfolio and requests muted inline autoplay', () => {
  const html = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');
  assert.match(html, /<title>Mi portfolio<\/title>/);
  assert.match(html, /property="og:title" content="Mi portfolio"/);
  const embed = html.match(/<iframe\b[^>]*\bsrc="([^"]+)"/);
  assert.ok(embed, 'expected a YouTube iframe');
  const url = new URL(embed[1].replaceAll('&amp;', '&'));
  assert.equal(url.origin, 'https://www.youtube-nocookie.com');
  assert.equal(url.pathname, '/embed/dQw4w9WgXcQ');
  assert.equal(url.searchParams.get('autoplay'), '1');
  assert.equal(url.searchParams.get('mute'), '1');
  assert.equal(url.searchParams.get('playsinline'), '1');
  assert.match(html, /allow="autoplay; encrypted-media; picture-in-picture"/);
  assert.match(html, /href="https:\/\/www\.youtube\.com\/watch\?v=dQw4w9WgXcQ"/);
});
