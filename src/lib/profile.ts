// The GitHub profile cover: SVG images and the README that links them. Pure string builders
// with no imports, so `node --test` runs them as they are.
// An SVG shown as an image cannot load anything, so fonts are system stacks and logos arrive
// as data URIs. Dark on purpose, like the social cards.

export interface ProfileBanner {
  name: string;
  role: string;
  focus: string;
  tagline: string;
  now: string[];
  products: string[];
}

export interface ProfileCard {
  id: string;
  name: string;
  accent: string;
  status: string;
  oneLiner: string;
  stack: string[];
  logo?: string;
}

export interface StackGroup {
  label: string;
  items: string[];
}

export interface ProfileReadme {
  base: string;
  name: string;
  bannerAlt: string;
  stackAlt: string;
  linkedin: string;
  projects: { id: string; name: string; oneLiner: string }[];
}

const BG = '#07070c';
const INK = '#f2f1f7';
const MUTED = '#8b88a3';
const SANS = 'Segoe UI, system-ui, -apple-system, Helvetica, Arial, sans-serif';
const MONO = 'Cascadia Code, Consolas, SFMono-Regular, Menlo, DejaVu Sans Mono, monospace';

const GRADIENT = `<stop offset="0" stop-color="#4f6bff"/><stop offset="0.5" stop-color="#8b5cf6"/><stop offset="1" stop-color="#e04fb8"/>`;

const esc = (value: string) =>
  value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

export function wrapLines(text: string, max: number, maxLines: number): string[] {
  const words = text.split(' ').flatMap((word) => word.match(new RegExp(`.{1,${max}}`, 'g')) ?? []);
  const lines: string[] = [];

  for (const word of words) {
    const last = lines[lines.length - 1];
    if (last !== undefined && last.length + word.length < max) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }

  if (lines.length <= maxLines) return lines;
  return [...lines.slice(0, maxLines - 1), `${lines[maxLines - 1].slice(0, max - 1).replace(/[.,;:]$/, '')}…`];
}

const open = (width: number, height: number, title: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img">
<title>${esc(title)}</title>`;

// Cuts by character count: an SVG cannot measure text, so limits assume the widest fallback font.
const clip = (text: string, max: number) => (text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text);

const fitStack = (items: string[], max: number) => {
  const kept = [...items];
  while (kept.length > 1 && kept.join(' · ').length > max) kept.pop();
  return clip(kept.join(' · '), max);
};

// ─── Banner ───

interface Row {
  text: string;
  kind: 'command' | 'name' | 'output' | 'products';
}

const ROW_HEIGHT: Record<Row['kind'], number> = { command: 46, name: 56, output: 36, products: 36 };

const bannerRows = (copy: ProfileBanner): Row[] => {
  const output = (text: string): Row[] => wrapLines(text, 68, Infinity).map((line) => ({ text: line, kind: 'output' }));
  const command = (text: string): Row => ({ text, kind: 'command' });

  // Product names may hold spaces, so the listing wraps between names, never inside one.
  const listing: string[] = [];
  for (const product of copy.products) {
    const entry = `${product}/`;
    const last = listing[listing.length - 1];
    if (last !== undefined && last.length + entry.length + 3 <= 68) listing[listing.length - 1] = `${last}   ${entry}`;
    else listing.push(entry);
  }

  return [
    command('whoami'),
    { text: copy.name, kind: 'name' },
    ...output(`${copy.role} · ${copy.focus}`),
    command('cat focus'),
    ...output(copy.tagline),
    command('cat now'),
    ...output(copy.now.join(' · ')),
    command('ls products'),
    ...listing.map((text): Row => ({ text, kind: 'products' })),
  ];
};

export function bannerSvg(copy: ProfileBanner): string {
  const rows = bannerRows(copy);
  const step = Math.min(0.4, 4.4 / rows.length);
  let y = 84;

  const body = rows.map((row, i) => {
    y += ROW_HEIGHT[row.kind];
    // The name is never animated, so an engine that stalls the animation still shows who this is.
    const typed = row.kind === 'name' ? '' : ` class="type" style="animation-delay:${(i * step).toFixed(2)}s"`;
    const attrs = `x="56" y="${y}"${typed} xml:space="preserve"`;

    if (row.kind === 'command') {
      return `<text ${attrs} font-family="${MONO}" font-size="22" fill="${INK}"><tspan fill="#34d399">$ </tspan>${esc(row.text)}</text>`;
    }
    if (row.kind === 'name') {
      return `<text ${attrs} font-family="${SANS}" font-size="44" font-weight="800" letter-spacing="-1" fill="url(#grad)">${esc(row.text)}</text>`;
    }
    const fill = row.kind === 'products' ? '#c4b5fd' : '#b7b5c8';
    return `<text ${attrs} font-family="${MONO}" font-size="22" fill="${fill}">${esc(row.text)}</text>`;
  });

  y += 46;
  const height = y + 34;
  const dots = ['#ff5f57', '#febc2e', '#28c840']
    .map((fill, i) => `<circle cx="${36 + i * 24}" cy="30" r="7" fill="${fill}"/>`)
    .join('');

  return `${open(1200, height, `${copy.name} — ${copy.role}, ${copy.focus}`)}
<style>
@media (prefers-reduced-motion: no-preference) {
  .type { animation: type 0.45s steps(34) backwards; }
  .cursor { animation: blink 1.1s steps(1) infinite; }
  @keyframes type { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0 0 0 0); } }
  @keyframes blink { 50% { opacity: 0; } }
}
</style>
<defs>
<linearGradient id="grad" gradientUnits="userSpaceOnUse" x1="56" y1="0" x2="620" y2="0">${GRADIENT}</linearGradient>
<linearGradient id="edge" x1="0" y1="0" x2="1" y2="1">${GRADIENT}</linearGradient>
<radialGradient id="glow" cx="0.88" cy="0.1" r="0.7">
<stop offset="0" stop-color="#8b5cf6" stop-opacity="0.38"/><stop offset="1" stop-color="#8b5cf6" stop-opacity="0"/>
</radialGradient>
</defs>
<rect x="1" y="1" width="1198" height="${height - 2}" rx="18" fill="${BG}"/>
<rect x="1" y="1" width="1198" height="${height - 2}" rx="18" fill="url(#glow)"/>
<rect x="1" y="1" width="1198" height="${height - 2}" rx="18" fill="none" stroke="url(#edge)" stroke-opacity="0.55" stroke-width="2"/>
${dots}
<text x="600" y="37" text-anchor="middle" font-family="${MONO}" font-size="18" fill="${MUTED}">ibai@oronoz: ~</text>
<line x1="1" y1="58" x2="1199" y2="58" stroke="#ffffff" stroke-opacity="0.08"/>
${body.join('\n')}
<text x="56" y="${y}" font-family="${MONO}" font-size="22" fill="#34d399">$ </text>
<rect class="cursor" x="86" y="${y - 20}" width="13" height="25" fill="${INK}"/>
</svg>
`;
}

// ─── Project card ───

export function cardSvg(card: ProfileCard): string {
  const textX = card.logo ? 124 : 32;
  const lines = wrapLines(card.oneLiner, 42, 4);

  return `${open(600, 300, `${card.name}: ${card.oneLiner}`)}
<defs>
<radialGradient id="glow" cx="0.92" cy="0" r="0.9">
<stop offset="0" stop-color="${card.accent}" stop-opacity="0.34"/><stop offset="1" stop-color="${card.accent}" stop-opacity="0"/>
</radialGradient>
<clipPath id="shape"><rect x="1" y="1" width="598" height="298" rx="16"/></clipPath>
</defs>
<g clip-path="url(#shape)">
<rect width="600" height="300" fill="${BG}"/>
<rect width="600" height="300" fill="url(#glow)"/>
<rect width="600" height="5" fill="${card.accent}"/>
</g>
<rect x="1" y="1" width="598" height="298" rx="16" fill="none" stroke="${card.accent}" stroke-opacity="0.45" stroke-width="2"/>
${card.logo ? `<image x="32" y="30" width="72" height="72" href="${card.logo}"/>` : ''}
<text x="${textX}" y="64" font-family="${SANS}" font-size="32" font-weight="700" fill="${INK}">${esc(clip(card.name, 24))}</text>
<circle cx="${textX + 5}" cy="89" r="5" fill="${card.accent}"/>
<text x="${textX + 18}" y="95" font-family="${MONO}" font-size="17" fill="${MUTED}">${esc(card.status)}</text>
${lines
  .map((line, i) => `<text x="32" y="${146 + i * 31}" font-family="${SANS}" font-size="23" fill="#c9c7d9">${esc(line)}</text>`)
  .join('\n')}
<text x="32" y="275" font-family="${MONO}" font-size="17" fill="${MUTED}">${esc(fitStack(card.stack.slice(0, 4), 50))}</text>
</svg>
`;
}

// ─── Stack strip ───

export function stackSvg(groups: StackGroup[]): string {
  const parts: string[] = [];
  let y = 28;

  for (const group of groups) {
    let x = 290;
    parts.push(
      `<text x="36" y="${y + 24}" font-family="${SANS}" font-size="20" font-weight="700" fill="${INK}">${esc(group.label)}</text>`,
    );

    for (const item of group.items) {
      const width = Math.round(item.length * 11 + 30);
      if (x + width > 1164 && x > 290) {
        x = 290;
        y += 46;
      }
      parts.push(
        `<rect x="${x}" y="${y}" width="${width}" height="36" rx="18" fill="#8b5cf6" fill-opacity="0.12" stroke="#8b5cf6" stroke-opacity="0.4"/>
<text x="${x + width / 2}" y="${y + 24}" text-anchor="middle" font-family="${MONO}" font-size="17" fill="#d9d6ea">${esc(item)}</text>`,
      );
      x += width + 10;
    }
    y += 60;
  }

  const height = y + 14;
  return `${open(1200, height, 'Tech stack')}
<rect x="1" y="1" width="1198" height="${height - 2}" rx="18" fill="${BG}" stroke="#ffffff" stroke-opacity="0.1"/>
${parts.join('\n')}
</svg>
`;
}

// ─── README ───

export function profileReadme(input: ProfileReadme): string {
  const { base } = input;
  const cards = input.projects
    .map(
      (project) =>
        `<a href="${base}/projects/${project.id}"><img src="${base}/profile/projects/${project.id}.svg" width="49%" alt="${esc(`${project.name}: ${project.oneLiner}`)}"></a>`,
    )
    .join('\n');

  return `<p align="center">
<a href="${base}"><img src="${base}/profile/banner.svg" width="100%" alt="${esc(input.bannerAlt)}"></a>
</p>

<p align="center">
${cards}
</p>

<p align="center">
<img src="${base}/profile/stack.svg" width="100%" alt="${esc(input.stackAlt)}">
</p>

<p align="center">
<a href="${base}/work"><b>All projects →</b></a> · <a href="${base}">Portfolio</a> · <a href="${esc(input.linkedin)}">LinkedIn</a>
</p>
`;
}
