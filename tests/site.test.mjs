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

/** Every built page. */
function htmlFiles(folder) {
  return readdirSync(folder, { recursive: true })
    .filter((file) => file.endsWith('.html'))
    .map((file) => join(folder, file));
}

/** The names of the .yaml files in a content folder, with their text. */
function loadYaml(folder) {
  const dir = join(root, 'src', 'content', folder);
  return readdirSync(dir)
    .filter((file) => file.endsWith('.yaml') && !file.startsWith('_'))
    .map((file) => ({ id: file.replace(/\.yaml$/, ''), raw: read(dir, file) }))
    .filter(({ raw }) => !/^draft:\s*true\b/m.test(raw));
}

const resources = loadYaml('resources');
const sets = loadYaml('sets');
const agents = loadAgents();
const published = agents.filter((a) => !a.draft);

test('the build output exists', () => {
  assert.ok(existsSync(join(dist, 'index.html')), 'Run `npm run build` first.');
});

test('home page: English, one question as the headline and every agent has a card', () => {
  const html = read(dist, 'index.html');
  assert.match(html, /<html lang="en"/);
  const heading = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1].replace(/<[^>]+>/g, '');
  assert.equal(heading, 'What do you want to do?');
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
  test(`${agent.slug}: Kitperch original; no GitHub, license or test claim without a record`, () => {
    const html = read(dist, 'agents', agent.slug, 'index.html');
    assert.ok(html.includes('Kitperch original'));
    assert.ok(!html.includes('Adapted from GitHub'));
    assert.ok(!html.includes('Platform tests'));
    assert.ok(!html.includes('License'));
  });
}

test('the character image is built and added to the page', () => {
  const html = read(dist, 'index.html');
  assert.match(html, /<img[^>]+class="character[^"]*hero__character/);
  assert.match(html, /alt="Kitperch’s woodpecker mascot"/);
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
    for (const file of html.match(/\/(?:brand\/kitperch-[a-z-]+\.svg|favicon\.svg|apple-touch-icon\.png)/g)) {
      assert.ok(existsSync(join(dist, file)), `${file} not found`);
    }
    for (const name of ['logo', 'logo-dark', 'mark']) assert.ok(html.includes(`/brand/kitperch-${name}.svg`));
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
  const pages = htmlFiles(dist);
  for (const page of pages) {
    const text = decodeEntities(read(page).replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' '));
    const found = text.match(turkish);
    assert.ok(!found, `${page}: "${found?.[0]}"`);
  }
});

test('home page: every set, skill and tool has a card', () => {
  const html = read(dist, 'index.html');
  for (const { id } of sets) assert.ok(html.includes(`href="/sets/${id}/"`), `${id} has no card`);
  for (const { id } of resources) assert.ok(html.includes(`href="/tools/${id}/"`), `${id} has no card`);
});

test('list pages show their own kind only', () => {
  const cards = (page) => [...read(dist, page, 'index.html').matchAll(/data-item-card[^>]*data-type="(\w+)"/g)].map((m) => m[1]);
  assert.deepEqual([...new Set(cards('agents'))], ['agent']);
  assert.equal(cards('agents').length, published.length);
  assert.deepEqual([...new Set(cards('tools'))].sort(), ['skill', 'tool']);
  assert.equal(cards('tools').length, resources.length);
});

for (const { id, raw } of resources) {
  test(`${id}: cost, license, level, check date, official link and the exact command are shown`, () => {
    const html = decodeEntities(read(dist, 'tools', id, 'index.html'));
    const link = raw.match(/^link: (\S+)/m)[1];
    assert.ok(html.includes(`href="${link}"`), 'the official link is missing');
    for (const label of ['Cost', 'Works with', 'Level', 'License', 'Checked']) assert.match(html, new RegExp(`<dt[^>]*>${label}</dt>`));
    assert.ok(html.includes('We haven’t tested it ourselves.'));
    const command = raw.match(/^ {2}command: (".*")$/m);
    if (command) assert.equal(html.match(/<pre id="command-text"[^>]*>([\s\S]*?)<\/pre>/)?.[1], JSON.parse(command[1]));
  });
}

for (const { id, raw } of sets) {
  test(`${id}: every step leads to a page that exists`, () => {
    const html = read(dist, 'sets', id, 'index.html');
    const used = [...raw.matchAll(/\{ (agent|resource): ([a-z0-9-]+)/g)];
    assert.ok(used.length >= 2);
    for (const [, kind, name] of used) {
      const path = kind === 'agent' ? 'agents' : 'tools';
      assert.ok(html.includes(`href="/${path}/${name}/"`), `${name} is not on the page`);
      assert.ok(existsSync(join(dist, path, name, 'index.html')), `${name} has no page`);
    }
  });
}

test('set pages answer real questions and can be shared', () => {
  for (const { id, raw } of sets) {
    const html = read(dist, 'sets', id, 'index.html');
    const title = JSON.parse(raw.match(/^search:\r?\n  title: (".*")/m)[1]);
    assert.ok(html.includes(`<title>${title} · Kitperch</title>`), `${id}: the search title is not used`);
    const questions = [...raw.matchAll(/^  - q: /gm)].length;
    assert.ok(questions >= 2, `${id} has ${questions} questions`);
    assert.equal(html.split('<details class="faq__item').length - 1, questions, `${id}: questions on the page`);
  }
  const pages = [...sets.map(({ id }) => ['sets', id]), ...resources.map(({ id }) => ['tools', id]), ...published.map(({ slug }) => ['agents', slug])];
  for (const [folder, id] of pages) assert.ok(read(dist, folder, id, 'index.html').includes('data-share'), `${folder}/${id} has no share button`);
});

test('every page has a title, a description, its own address and a preview image that exists', () => {
  const titles = new Map();
  for (const page of htmlFiles(dist)) {
    const html = read(page);
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    assert.ok(title, page);
    assert.ok(!titles.has(title), `${page} and ${titles.get(title)} have the same title`);
    titles.set(title, page);
    assert.match(html, /<meta name="description" content="[^"]{20,}/, page);
    assert.match(html, /<link rel="canonical" href="https:\/\/kitperch\.com\//, page);
    const image = html.match(/property="og:image" content="https:\/\/kitperch\.com([^"]+)"/)?.[1];
    assert.ok(image && existsSync(join(dist, image)), `${page}: preview image ${image}`);
  }
});

test('links inside the site lead to pages that exist', () => {
  for (const page of htmlFiles(dist)) {
    for (const [, href] of read(page).matchAll(/<a[^>]+href="(\/[^"#?]*)/g)) {
      assert.ok(existsSync(join(dist, href, 'index.html')), `${page}: ${href}`);
    }
  }
});

test('sitemap and robots.txt list every page', () => {
  const sitemap = read(dist, 'sitemap.xml');
  const listed = [...sitemap.matchAll(/<loc>https:\/\/kitperch\.com(\/[^<]*)<\/loc>/g)].map((m) => m[1]);
  const built = htmlFiles(dist).filter((file) => file.endsWith('index.html'));
  assert.equal(new Set(listed).size, listed.length);
  assert.equal(listed.length, built.length);
  for (const path of listed) assert.ok(existsSync(join(dist, path, 'index.html')), path);
  assert.match(read(dist, 'robots.txt'), /Sitemap: https:\/\/kitperch\.com\/sitemap\.xml/);
});

test('the visitor counter loads only with a site code', () => {
  const code = read(root, 'src', 'config', 'site.ts').match(/goatcounterCode: '([^']*)'/)[1];
  assert.equal(read(dist, 'index.html').includes('gc.zgo.at'), code !== '');
});

test('search data: every agent, skill, tool and set once, and each address exists', () => {
  const entries = JSON.parse(read(dist, 'search.json'));
  assert.equal(entries.length, published.length + resources.length + sets.length);
  assert.equal(new Set(entries.map((entry) => entry.href)).size, entries.length);
  for (const entry of entries) {
    assert.ok(existsSync(join(dist, entry.href, 'index.html')), entry.href);
    if (entry.image) assert.ok(existsSync(join(dist, entry.image)), entry.image);
  }
});

test('home page cards: the numbers come from the library, and "Copy template" copies a whole template', () => {
  const html = decodeEntities(read(dist, 'index.html'));
  assert.ok(html.includes(`${published.length} agents, each made for one job.`));
  assert.ok(html.includes(`of ${published.length + resources.length} fit`));
  const text = html.match(/<pre id="demo-template"[^>]*>([\s\S]*?)<\/pre>/)?.[1];
  assert.ok(published.some((agent) => agent.body.replace(/\r\n/g, '\n') === text?.replace(/\r\n/g, '\n')));
});

test('home page rules: sources and licenses are shown; nothing claims to be tested', () => {
  const rules = read(dist, 'index.html').match(/<section id="rules"[\s\S]*?<\/section>/)?.[0] ?? '';
  assert.equal([...rules.matchAll(/<details/g)].length, 5);
  assert.match(rules, /MIT|Apache-2\.0/);
  assert.ok(!/\btested\b/.test(rules.replaceAll('We haven’t tested it ourselves.', '')));
});

const digests = loadYaml('digests');

test('weekly digest: in the menu once there is an issue, newest first', () => {
  const menu = read(dist, 'index.html').match(/<header class="topbar"[\s\S]*?<\/header>/)?.[0] ?? '';
  assert.equal(menu.includes('href="/digest/"'), digests.length > 0);
  const listed = [...read(dist, 'digest', 'index.html').matchAll(/<a href="\/digest\/([\d-]+)\/"/g)].map((m) => m[1]);
  assert.deepEqual(listed, digests.map(({ id }) => id).sort().reverse());
});

for (const { id, raw } of digests) {
  test(`digest ${id}: every news item links to its source, every tool to its card`, () => {
    const html = decodeEntities(read(dist, 'digest', id, 'index.html'));
    const urls = [...raw.matchAll(/^\s+url: "?(https:\/\/[^"\s]+)/gm)].map((m) => m[1]);
    assert.ok(urls.length >= 3 && urls.length <= 5);
    for (const url of urls) assert.ok(html.includes(`href="${url}"`), url);
    assert.equal([...html.matchAll(/data-item-card/g)].length, 3);
    assert.ok(html.includes('We haven’t tried the products ourselves.'));
  });
}

test('motion: hidden parts stay hidden, and "reduce motion" stops everything', () => {
  const css = readdirSync(join(dist, '_astro'))
    .filter((file) => file.endsWith('.css'))
    .map((file) => read(dist, '_astro', file))
    .join('\n');
  assert.match(css, /\[hidden\]\s*\{\s*display:\s*none\s*!important/);
  assert.match(css, /prefers-reduced-motion:\s*reduce\)\s*\{[\s\S]*?animation-delay:\s*0s\s*!important/);
  // The build tool must not drop the parts that need a new browser.
  assert.match(css, /::details-content/);
  assert.match(css, /@starting-style/);
});
