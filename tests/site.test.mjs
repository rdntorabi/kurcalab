// Checks the built site (dist/). To run it: npm test
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

const root = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const dist = join(root, 'dist');
const agentsDir = join(root, 'src', 'content', 'agents');

const read = (...parts) => readFileSync(join(...parts), 'utf8');

function decodeEntities(html) {
  return html
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

/** Reads the agent files: { slug, draft, body } */
function loadAgents() {
  return readdirSync(agentsDir)
    .filter((file) => file.endsWith('.md') && !file.startsWith('_'))
    .map((file) => {
      const raw = read(agentsDir, file).replace(/\r\n/g, '\n');
      const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
      assert.ok(match, `${file}: frontmatter not found`);
      const [, frontmatter, body] = match;
      const slug = frontmatter.match(/^slug:\s*(\S+)/m)?.[1];
      const draft = /^draft:\s*true\b/m.test(frontmatter);
      const sourceType = frontmatter.match(/^source:[^\n]*\n[ \t]+type:\s*(\S+)/m)?.[1] ?? 'kurcalab';
      const character = frontmatter.match(/^character:\s*([^\s#]+)/m)?.[1];
      return { file, slug, draft, character, sourceType, body: body.trim() };
    });
}

const agents = loadAgents();
const published = agents.filter((a) => !a.draft);

test('the build output exists', () => {
  assert.ok(existsSync(join(dist, 'index.html')), 'Run `npm run build` first.');
});

test('home page: English, a one-sentence description and "View template" for every agent', () => {
  const html = read(dist, 'index.html');
  assert.match(html, /<html lang="en"/);
  const heading = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1].replace(/<[^>]+>/g, '');
  assert.equal(heading, 'Copy ready-made AI agents and run them in your own chat.');
  for (const agent of published) {
    assert.ok(html.includes(`href="/agents/${agent.slug}/"`), `${agent.slug} has no card`);
  }
  assert.ok(html.includes('View template'));
});

for (const agent of published) {
  test(`${agent.slug}: the detail page contains the whole template`, () => {
    const file = join(dist, 'agents', agent.slug, 'index.html');
    assert.ok(existsSync(file), `${file} is missing`);
    const html = read(file);
    const pre = html.match(/<pre id="template-text"[^>]*>([\s\S]*?)<\/pre>/);
    assert.ok(pre, 'template text block not found');
    assert.equal(decodeEntities(pre[1]).replace(/\r\n/g, '\n'), agent.body.replace(/\r\n/g, '\n'));
  });

  test(`${agent.slug}: copy button, status area and next step`, () => {
    const html = read(dist, 'agents', agent.slug, 'index.html');
    assert.ok(html.includes('data-copy-target="template-text"'));
    assert.ok(html.includes('Copy template'));
    assert.match(html, /id="copy-status-top"[^>]*role="status"/);
    assert.ok(html.includes('Open a new chat in Claude or ChatGPT and paste the template.'));
    assert.ok(html.includes('id="example"'), 'the example section is missing');
  });
}

test('drafts are not published', () => {
  for (const agent of agents.filter((a) => a.draft)) {
    assert.ok(!existsSync(join(dist, 'agents', agent.slug)), `${agent.slug} is a draft but it is published`);
  }
  assert.ok(!existsSync(join(dist, 'agents', 'commenter')), 'the blank template must not be published');
});

for (const agent of published.filter((a) => a.sourceType === 'github')) {
  test(`${agent.slug}: adapted from GitHub; source and license are shown, no claim of testing`, () => {
    const html = read(dist, 'agents', agent.slug, 'index.html');
    assert.ok(html.includes('Adapted from GitHub'));
    assert.match(html, /href="https:\/\/github\.com\//);
    assert.ok(html.includes('License'), 'an agent from GitHub must show its license');
    assert.ok(!html.includes('Platform tests'));
  });
}

for (const agent of published.filter((a) => a.sourceType === 'kurcalab')) {
  test(`${agent.slug}: Kurcalab original; no GitHub, license or test claim without a record`, () => {
    const html = read(dist, 'agents', agent.slug, 'index.html');
    assert.ok(html.includes('Kurcalab original'));
    assert.ok(!html.includes('Adapted from GitHub'));
    assert.ok(!html.includes('Platform tests'));
    assert.ok(!html.includes('License'));
  });
}

test('the character image is built and added to the page', () => {
  const html = read(dist, 'index.html');
  assert.match(html, /<img[^>]+class="character[^"]*hero__character/);
  assert.match(html, /alt="Kurcalab’s woodpecker mascot"/);
});

test('every agent has its own character and its image exists', () => {
  const seen = new Map();
  for (const agent of published) {
    assert.ok(agent.character, `${agent.slug}: no character field`);
    assert.ok(
      !seen.has(agent.character),
      `${agent.slug} and ${seen.get(agent.character)} use the same character (${agent.character}); add a new one`,
    );
    seen.set(agent.character, agent.slug);
    assert.ok(existsSync(join(root, 'src', 'assets', 'characters', `${agent.character}.png`)), `${agent.character}.png not found`);
    const html = read(dist, 'agents', agent.slug, 'index.html');
    assert.match(html, /class="agent-character/, `${agent.slug}: no character image on the page`);
  }
});

test('dark theme: script before the page is drawn, switch and both logos', () => {
  for (const file of [join(dist, 'index.html'), join(dist, 'agents', 'scriptwriter', 'index.html')]) {
    const html = read(file);
    const head = html.slice(0, html.indexOf('</head>'));
    assert.ok(head.includes('kurcalab-tema'), 'the theme script is not in <head>');
    assert.match(html, /data-theme-toggle[^>]*aria-pressed="false"[^>]*aria-label="Dark theme"/);
    assert.ok(html.includes('/brand/kurcalab-logo-koyu-tema.png'));
  }
});

test('old Turkish addresses lead to a page that exists', () => {
  const rules = read(dist, '_redirects').split('\n').filter((line) => line.startsWith('/ajanlar/') && !line.includes('*'));
  assert.equal(rules.length, 18);
  for (const rule of rules) {
    const [, target, status] = rule.split(/\s+/);
    assert.equal(status, '301');
    assert.ok(existsSync(join(dist, target, 'index.html')), `${target} is missing`);
  }
});

test('no Turkish left in the published pages', () => {
  // Names of people in the examples are fine; Turkish function words are not.
  const turkish = /(?<![\p{L}’'])(ve|için|bir|şablon\p{L}*|ajan(?!s)\p{L}*|değil|kullanıcı\p{L}*)(?![\p{L}])/iu;
  const pages = [join(dist, 'index.html'), join(dist, '404.html'), ...published.map((a) => join(dist, 'agents', a.slug, 'index.html'))];
  for (const page of pages) {
    const text = decodeEntities(read(page).replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' '));
    const found = text.match(turkish);
    assert.ok(!found, `${page}: "${found?.[0]}"`);
  }
});
