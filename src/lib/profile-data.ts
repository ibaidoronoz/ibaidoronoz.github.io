// Content for the GitHub profile cover, taken from the same sources as the site.

import { getCollection } from 'astro:content';
import { getSite } from '../data/site';
import { ui } from '../data/i18n/ui';

export const featuredProjects = async () =>
  (await getCollection('projects'))
    .filter((project) => project.data.tier === 'featured')
    .sort((a, b) => a.data.order - b.data.order);

export const profileSite = () => getSite('en');
export const statusLabel = (status: keyof typeof ui.en.status) => ui.en.status[status];

export const svgResponse = (svg: string) =>
  new Response(svg, { headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' } });
