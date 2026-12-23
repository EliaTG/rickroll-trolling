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

test('links to the real project page next to the portfolio title', () => {
  const html = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');
  const header = html.match(/<header\b[^>]*>([\s\S]*?)<\/header>/);
  assert.ok(header, 'expected a portfolio header');
  assert.match(header[1], /<\/h1>\s*<a\b[^>]*\shref="\/proyecto-real\/"[^>]*>ya proyecto real<\/a>/);
});

test('requests muted inline autoplay for the Short on the real project page', () => {
  const html = readFileSync(new URL('../dist/proyecto-real/index.html', import.meta.url), 'utf8');
  const embed = html.match(/<iframe\b[^>]*\bsrc="([^"]+)"[^>]*>/);
  assert.ok(embed, 'expected a YouTube iframe');
  const url = new URL(embed[1].replaceAll('&amp;', '&'));
  assert.equal(url.origin, 'https://www.youtube-nocookie.com');
  assert.equal(url.pathname, '/embed/Ay8lynMZ4mE');
  assert.equal(url.searchParams.get('autoplay'), '1');
  assert.equal(url.searchParams.get('mute'), '1');
  assert.equal(url.searchParams.get('playsinline'), '1');
  assert.match(embed[0], /\ballow="autoplay;/);
  assert.match(html, /href="https:\/\/www\.youtube\.com\/shorts\/Ay8lynMZ4mE"/);
});
