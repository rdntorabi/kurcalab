/**
 * Kurcalab içerik modeli.
 *
 * - Kategoriler:  src/content/categories.yaml
 * - Ajanlar:      src/content/agents/<slug>.md  (bir dosya = bir ajan)
 *
 * Ajan dosyasında üst bilgi (frontmatter) alanları aşağıdaki şemaya uymalı;
 * dosyanın gövdesi, ziyaretçinin kopyalayacağı şablonun (talimatların) tamamıdır.
 * "_" ile başlayan dosyalar yayınlanmaz (ör. _yeni-ajan-sablonu.md).
 */
import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { characterIds } from './lib/characters';

const categories = defineCollection({
  loader: file('src/content/categories.yaml'),
  schema: z.object({
    name: z.string(),
    description: z.string().optional(),
    /** Kategorinin karakteri (src/lib/characters.ts). Bu kategorideki ajanların küçük resminde görünür. */
    character: z.enum(characterIds).optional(),
    order: z.number().default(100),
  }),
});

const agents = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/agents' }),
  schema: z.object({
    /** Adres çubuğunda görünür: /ajanlar/<slug>/ — küçük harf, rakam ve tire. */
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug yalnızca küçük harf, rakam ve tire içerebilir.'),
    /** Görevine göre kısa Türkçe ad: Senarist, Kurgucu, Editör… */
    name: z.string().min(2),
    /** categories.yaml içindeki bir kimlik. */
    category: reference('categories'),
    /** Tek satırlık somut sonuç. İlk kez gelen ziyaretçi ne işe yaradığını buradan anlar. */
    outcome: z.string().min(10),
    /** Ajanın ne yaptığını anlatan kısa paragraf. */
    summary: z.string(),
    /** Ajanın çalışma adımları (isteğe bağlı). */
    steps: z.array(z.string()).default([]),
    /** Ziyaretçinin yanında getirmesi gerekenler. */
    inputs: z
      .array(
        z.object({
          label: z.string(),
          description: z.string(),
          required: z.boolean().default(true),
        }),
      )
      .min(1),
    /** Gerçekçi örnek: ziyaretçinin girdisi, varsa ara yazışma ve sonuç. */
    example: z.object({
      title: z.string(),
      input: z.string(),
      exchange: z
        .array(
          z.object({
            agent: z.string(),
            user: z.string(),
          }),
        )
        .default([]),
      output: z.string(),
      /** Ana sayfadaki önizlemede gösterilecek kısa alıntı (isteğe bağlı). */
      highlight: z.string().optional(),
    }),
    /** Kaynak: Kurcalab orijinali ya da uyarlanan GitHub deposu. */
    source: z.discriminatedUnion('type', [
      z.object({
        type: z.literal('kurcalab'),
        note: z.string().optional(),
      }),
      z.object({
        type: z.literal('github'),
        repo: z.string(),
        url: z.url(),
        author: z.string().optional(),
        note: z.string().optional(),
      }),
    ]),
    /** Lisans bilgisi (isteğe bağlı; yalnızca doldurulursa gösterilir). */
    license: z
      .object({
        name: z.string(),
        url: z.url().optional(),
      })
      .optional(),
    /** Sohbet dışında gereken araçlar (isteğe bağlı). */
    tools: z
      .array(
        z.object({
          name: z.string(),
          purpose: z.string().optional(),
          url: z.url().optional(),
          required: z.boolean().default(true),
        }),
      )
      .default([]),
    /** Gerçekten yapılmış platform testleri (isteğe bağlı; yalnızca kayıt varsa gösterilir). */
    platformTests: z
      .array(
        z.object({
          platform: z.string(),
          model: z.string().optional(),
          date: z.coerce.date(),
          result: z.enum(['works', 'partial', 'fails']),
          notes: z.string().optional(),
        }),
      )
      .default([]),
    /** Ajanın işini anlatan simge ve sahne (clapperboard, scissors, pen, calendar özel sahne açar). */
    icon: z.string().default('bot'),
    /** İsteğe bağlı: kategori karakteri yerine bu ajana özel karakter (src/lib/characters.ts). */
    character: z.enum(characterIds).optional(),
    /** Yedek yüz: kategorinin ya da ajanın karakteri yoksa çizilen yüz (src/components/AgentFace.astro). */
    face: z
      .object({
        shape: z.enum(['cloud', 'square', 'triangle', 'flower', 'heart']).default('cloud'),
        color: z.enum(['violet', 'ink', 'lime', 'lilac', 'lavender']).default('violet'),
        eyes: z.enum(['dots', 'pause', 'sleepy']).default('dots'),
        accessories: z.array(z.enum(['beret', 'glasses', 'bowtie'])).default([]),
      })
      .prefault({}),
    /** Aramada eşleşmesi için ek iş/anahtar kelimeler. */
    keywords: z.array(z.string()).default([]),
    /** Ana sayfada öne çıkarılsın mı? Birden fazlaysa sıralamada ilki seçilir. */
    featured: z.boolean().default(false),
    /** Kütüphanedeki sıra (küçük olan önce). */
    order: z.number().default(100),
    /** Şablonun dili. */
    lang: z.string().default('tr'),
    /** Taslaklar yalnızca geliştirme sunucusunda görünür, yayına çıkmaz. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { categories, agents };
