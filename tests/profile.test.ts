import assert from 'node:assert/strict';
import { test } from 'node:test';
import { bannerSvg, cardSvg, profileReadme, stackSvg, wrapLines } from '../src/lib/profile.ts';

const card = {
  id: 'kura',
  name: 'Kura',
  accent: '#10b981',
  status: 'Active development',
  oneLiner: 'Bank movements sort themselves.',
  stack: ['Python', 'FastAPI'],
  logo: 'data:image/png;base64,AAAA',
};

const banner = {
  name: 'Ada Lovelace',
  role: 'Engineer',
  focus: 'Payments',
  tagline: 'Building things where errors cost money.',
  now: ['Payments', 'Agents'],
  products: ['Kizuna', 'Kura'],
};

const readme = {
  base: 'https://x.test',
  name: 'Ada Lovelace',
  bannerAlt: 'banner',
  stackAlt: 'stack',
  linkedin: 'https://x.test/in/ada',
  projects: [{ id: 'kura', name: 'Kura', oneLiner: 'Bank movements.' }],
};

const height = (svg: string) => Number(svg.match(/<svg[^>]* height="(\d+)"/)![1]);

test('wrapLines never exceeds max, even for one long word', () => {
  for (const line of wrapLines(`short ${'x'.repeat(100)} end`, 20, 4)) assert.ok(line.length <= 20);
});

test('wrapLines marks truncation', () => {
  const lines = wrapLines('one two three four five six', 8, 2);
  assert.equal(lines.length, 2);
  assert.ok(lines[1].endsWith('…'));
  assert.ok(lines[1].length <= 8);
});

test('card escapes markup', () => {
  const svg = cardSvg({ ...card, name: 'A & <B>', oneLiner: 'say "hi" & <go>' });
  assert.ok(svg.includes('A &amp; &lt;B&gt;'));
  assert.ok(!svg.includes('<go>'));
});

test('card keeps a 140-character one-liner whole', () => {
  const oneLiner = 'word '.repeat(28).trim();
  assert.ok(!cardSvg({ ...card, oneLiner }).includes('…'));
});

test('card without logo has no image element', () => {
  assert.ok(!cardSvg({ ...card, logo: undefined }).includes('<image'));
});

test('card shows at most four stack items', () => {
  assert.ok(!cardSvg({ ...card, stack: ['a1', 'b2', 'c3', 'd4', 'e5'] }).includes('e5'));
});

test('banner animates only when motion is allowed', () => {
  const svg = bannerSvg(banner);
  const guard = svg.indexOf('prefers-reduced-motion: no-preference');
  assert.ok(guard >= 0);
  assert.ok(svg.indexOf('animation') > guard);
});

test('banner grows to fit more products and drops none', () => {
  const products = Array.from({ length: 24 }, (_, i) => `Product number ${i}`);
  const svg = bannerSvg({ ...banner, products });
  assert.ok(height(svg) > height(bannerSvg(banner)));
  assert.ok(svg.includes('Product number 23'));
});

test('stack chips wrap and the image grows', () => {
  const few = stackSvg([{ label: 'Backend', items: ['Java'] }]);
  const many = stackSvg([{ label: 'Backend', items: Array.from({ length: 30 }, (_, i) => `Tool ${i}`) }]);
  assert.ok(height(many) > height(few));
  assert.ok(many.includes('Tool 29'));
});

test('readme links every project and escapes alt text', () => {
  const md = profileReadme({ ...readme, projects: [{ id: 'kura', name: 'Kura', oneLiner: 'a "b" & c' }] });
  assert.ok(md.includes('href="https://x.test/projects/kura"'));
  assert.ok(md.includes('src="https://x.test/profile/projects/kura.svg"'));
  assert.ok(md.includes('alt="Kura: a &quot;b&quot; &amp; c"'));
  assert.ok(md.includes('href="https://x.test/work"'));
});

// The clip box of a typed line can be narrower than its glyphs: it must not outlive the animation.
test('banner leaves no clip on a line once it is typed', () => {
  assert.match(bannerSvg(banner), /\.type \{ animation: type [^;]* backwards; \}/);
});

test('card cuts a name too long for its width', () => {
  const svg = cardSvg({ ...card, name: 'Crypto Market Intelligence Platform' });
  assert.match(svg, />Crypto Market Intell[^<]{0,3}…<\/text>/);
});

test('card drops stack items that would not fit, never mid-name', () => {
  const stack = ['Python', 'FastAPI', 'SQLAlchemy (async)', 'lightweight-charts'];
  const svg = cardSvg({ ...card, stack });
  assert.ok(svg.includes('>Python · FastAPI · SQLAlchemy (async)</text>'));
});

test('banner shows the name even if the animation never advances', () => {
  const nameLine = bannerSvg(banner).split('\n').find((line) => line.includes('>Ada Lovelace</text>'))!;
  assert.ok(!nameLine.includes('class="type"'));
});
