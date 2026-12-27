/**
 * Preview images for shared links (1200 × 630): the characters on the brand banner, with the logo.
 * There is no text in them: chats and social media show the title and description beside the image.
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import sharp from 'sharp';
import { getPublishedAgents } from '../../lib/agents';
import { getItems, getSets, resolveSteps, setAgents } from '../../lib/library';

const WIDTH = 1200;
const HEIGHT = 630;

export const getStaticPaths: GetStaticPaths = async () => {
  const [agents, items, sets] = await Promise.all([getPublishedAgents(), getItems(), getSets()]);
  return [
    { params: { path: 'default' }, props: { cast: agents.slice(0, 3).map((agent) => agent.data.character) } },
    ...agents.map((agent) => ({ params: { path: `agents/${agent.id}` }, props: { cast: [agent.data.character] } })),
    ...sets.map((set) => ({
      params: { path: `sets/${set.id}` },
      props: { cast: setAgents(resolveSteps(set, items)).slice(0, 3).map((agent) => agent.data.character) },
    })),
  ];
};

const background = new TextEncoder().encode(`<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}">
  <defs><linearGradient id="g"><stop offset=".3" stop-color="#22173a"/><stop offset="1" stop-color="#38265b"/></linearGradient></defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <path d="M760 0H1200V630H420Z" fill="#7349d3" opacity=".45"/>
  <path d="M1060 0H1200V630H780Z" fill="#7349d3" opacity=".55"/>
</svg>`);

export const GET: APIRoute = async ({ props }) => {
  const cast = props.cast as string[];
  const size = cast.length > 1 ? 300 : 440;
  const gap = 24;
  const left = Math.round((WIDTH - cast.length * size - (cast.length - 1) * gap) / 2);
  const characters = await Promise.all(
    cast.map(async (id, i) => ({
      input: await sharp(`src/assets/characters/${id}.png`)
        .resize(size, size, { fit: 'contain', background: '#0000' })
        .toBuffer(),
      left: left + i * (size + gap),
      top: Math.round((HEIGHT - size) / 2) + 40,
    })),
  );
  const logo = await sharp('public/brand/kitperch-logo-dark.svg', { density: 144 }).resize({ width: 300 }).toBuffer();
  const image = await sharp(background)
    .composite([...characters, { input: logo, left: 56, top: 48 }])
    .jpeg({ quality: 86 })
    .toBuffer();
  return new Response(new Uint8Array(image), { headers: { 'Content-Type': 'image/jpeg' } });
};
