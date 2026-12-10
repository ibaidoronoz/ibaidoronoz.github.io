import type { APIRoute } from 'astro';
import { bannerSvg } from '../../lib/profile';
import { featuredProjects, profileSite, svgResponse } from '../../lib/profile-data';

export const GET: APIRoute = async () => {
  const site = profileSite();
  return svgResponse(
    bannerSvg({
      name: site.name,
      role: site.role,
      focus: site.focus,
      tagline: site.tagline,
      now: site.now.branches.map((branch) => branch.label),
      products: (await featuredProjects()).map((project) => project.data.name),
    }),
  );
};
