// Derlenmiş siteyi (dist/) denetler. Çalıştırmak için: npm test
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

/** Ajan dosyalarını okur: { slug, draft, body } */
function loadAgents() {
  return readdirSync(agentsDir)
    .filter((file) => file.endsWith('.md') && !file.startsWith('_'))
    .map((file) => {
      const raw = read(agentsDir, file).replace(/\r\n/g, '\n');
      const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
      assert.ok(match, `${file}: üst bilgi (frontmatter) bulunamadı`);
      const [, frontmatter, body] = match;
      const slug = frontmatter.match(/^slug:\s*(\S+)/m)?.[1];
      const draft = /^draft:\s*true\b/m.test(frontmatter);
      const sourceType = frontmatter.match(/^source:[^\n]*\n[ \t]+type:\s*(\S+)/m)?.[1] ?? 'kurcalab';
      // face: bloğundaki girintili satırlar → karşılaştırılabilir bir imza
      const faceBlock = frontmatter.match(/^face:[^\n]*\n((?:[ \t]+[^\n]*\n?)*)/m)?.[1] ?? '';
      const face = faceBlock
        .split('\n')
        .map((line) => line.replace(/#.*/, '').trim())
        .filter(Boolean)
        .sort()
        .join('|');
      return { file, slug, draft, face, sourceType, body: body.trim() };
    });
}

const agents = loadAgents();
const published = agents.filter((a) => !a.draft);

test('derleme çıktısı var', () => {
  assert.ok(existsSync(join(dist, 'index.html')), 'Önce `npm run build` çalıştır.');
});

test('ana sayfa: Türkçe, tek cümlelik tanım ve her ajan için "Şablonu incele"', () => {
  const html = read(dist, 'index.html');
  assert.match(html, /<html lang="tr"/);
  assert.match(html, /<h1[^>]*>Hazır yapay zekâ ajanlarını kopyala, kendi sohbetinde çalıştır\.<\/h1>/);
  for (const agent of published) {
    assert.ok(html.includes(`href="/ajanlar/${agent.slug}/"`), `${agent.slug} kartı yok`);
  }
  assert.ok(html.includes('Şablonu incele'));
});

for (const agent of published) {
  test(`${agent.slug}: detay sayfası şablonun tamamını, eksiksiz içeriyor`, () => {
    const file = join(dist, 'ajanlar', agent.slug, 'index.html');
    assert.ok(existsSync(file), `${file} yok`);
    const html = read(file);
    const pre = html.match(/<pre id="sablon-metni"[^>]*>([\s\S]*?)<\/pre>/);
    assert.ok(pre, 'şablon metni bloğu bulunamadı');
    assert.equal(decodeEntities(pre[1]).replace(/\r\n/g, '\n'), agent.body.replace(/\r\n/g, '\n'));
  });

  test(`${agent.slug}: kopyala düğmesi, onay alanı ve sonraki adım`, () => {
    const html = read(dist, 'ajanlar', agent.slug, 'index.html');
    assert.ok(html.includes('data-copy-target="sablon-metni"'));
    assert.ok(html.includes('Şablonu kopyala'));
    assert.match(html, /id="kopyalama-durumu-ust"[^>]*role="status"/);
    assert.ok(html.includes('Claude veya ChatGPT’de yeni bir sohbet aç ve şablonu yapıştır.'));
    assert.ok(html.includes('id="ornek"'), 'örnek bölümü yok');
  });
}

test('taslaklar yayına çıkmıyor', () => {
  for (const agent of agents.filter((a) => a.draft)) {
    assert.ok(!existsSync(join(dist, 'ajanlar', agent.slug)), `${agent.slug} taslak ama yayında`);
  }
  assert.ok(!existsSync(join(dist, 'ajanlar', 'yorumcu')), 'örnek şablon dosyası yayına çıkmamalı');
});

for (const agent of published.filter((a) => a.sourceType === 'github')) {
  test(`${agent.slug}: GitHub'dan uyarlanmış; kaynak ve lisans görünüyor, test iddiası yok`, () => {
    const html = read(dist, 'ajanlar', agent.slug, 'index.html');
    assert.ok(html.includes('GitHub’dan uyarlandı'));
    assert.match(html, /href="https:\/\/github\.com\//);
    assert.ok(html.includes('Lisans'), 'GitHub kaynaklı ajanın lisansı gösterilmeli');
    assert.ok(!html.includes('Platform testleri'));
  });
}

for (const agent of published.filter((a) => a.sourceType === 'kurcalab')) {
  test(`${agent.slug}: Kurcalab orijinali; kayıt olmadan GitHub, lisans ya da test iddiası yok`, () => {
    const html = read(dist, 'ajanlar', agent.slug, 'index.html');
    assert.ok(html.includes('Kurcalab orijinali'));
    assert.ok(!html.includes('GitHub’dan uyarlandı'));
    assert.ok(!html.includes('Platform testleri'));
    assert.ok(!html.includes('Lisans'));
  });
}

test('karakter görseli derlenip sayfaya ekleniyor', () => {
  const html = read(dist, 'index.html');
  assert.match(html, /<img[^>]+class="character[^"]*hero__character/);
  assert.match(html, /alt="Kurcalab’ın ağaçkakan maskotu"/);
});

test('her ajanın bir karakteri var (kendi seçimi ya da kategorisininki) ve görseli mevcut', () => {
  const yaml = read(root, 'src', 'content', 'categories.yaml').replace(/\r\n/g, '\n');
  const categoryCharacter = new Map(
    [...yaml.matchAll(/^- id:\s*(\S+)\n(?:[ \t]+.*\n)*?[ \t]+character:\s*(\S+)/gm)].map((m) => [m[1], m[2]]),
  );
  for (const agent of published) {
    const raw = read(agentsDir, agent.file).replace(/\r\n/g, '\n');
    const own = raw.match(/^character:\s*(\S+)/m)?.[1];
    const category = raw.match(/^category:\s*(\S+)/m)?.[1];
    const character = own ?? categoryCharacter.get(category);
    assert.ok(character, `${agent.slug}: karakter yok (${category} kategorisine character ekle)`);
    assert.ok(existsSync(join(root, 'src', 'assets', 'characters', `${character}.png`)), `${character}.png bulunamadı`);
    const html = read(dist, 'ajanlar', agent.slug, 'index.html');
    assert.match(html, /class="agent-character/, `${agent.slug}: sayfada karakter görseli yok`);
  }
});

test('koyu tema: sayfa çizilmeden önce tema betiği, anahtar ve iki logo var', () => {
  for (const file of [join(dist, 'index.html'), join(dist, 'ajanlar', 'senarist', 'index.html')]) {
    const html = read(file);
    const head = html.slice(0, html.indexOf('</head>'));
    assert.ok(head.includes('kurcalab-tema'), 'tema betiği <head> içinde değil');
    assert.match(html, /data-theme-toggle[^>]*aria-pressed="false"[^>]*aria-label="Koyu tema"/);
    assert.ok(html.includes('/brand/kurcalab-logo-koyu-tema.png'));
  }
});
