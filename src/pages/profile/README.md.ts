import type { APIRoute } from 'astro';
import { profileReadme } from '../../lib/profile';
import { featuredProjects, profileSite } from '../../lib/profile-data';

export const GET: APIRoute = async ({ site }) => {
  const copy = profileSite();
  const markdown = profileReadme({
    base: site!.origin,
    name: copy.name,
    bannerAlt: `${copy.name} — ${copy.role}, ${copy.focus}. ${copy.tagline}`,
    stackAlt: `Tech stack: ${copy.stackGroups.flatMap((group) => group.items).join(', ')}`,
    linkedin: copy.links.linkedin,
    projects: (await featuredProjects()).map(({ id, data }) => ({ id, name: data.name, oneLiner: data.oneLiner })),
  });
  return new Response(markdown, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
