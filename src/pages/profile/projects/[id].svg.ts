import type { APIRoute, GetStaticPaths } from 'astro';
import { join } from 'node:path';
import sharp from 'sharp';
import { cardSvg } from '../../../lib/profile';
import { featuredProjects, statusLabel, svgResponse } from '../../../lib/profile-data';

type Project = Awaited<ReturnType<typeof featuredProjects>>[number];

export const getStaticPaths = (async () =>
  (await featuredProjects()).map((project) => ({
    params: { id: project.id },
    props: { project },
  }))) satisfies GetStaticPaths;

// An SVG shown as an image cannot fetch its logo, so it travels inside the file.
const dataUri = async (logo: string) => {
  const png = await sharp(join(process.cwd(), 'public', logo))
    .resize(144, 144, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png({ compressionLevel: 9 })
    .toBuffer();
  return `data:image/png;base64,${png.toString('base64')}`;
};

export const GET: APIRoute = async ({ props }) => {
  const { id, data } = props.project as Project;
  return svgResponse(
    cardSvg({
      id,
      name: data.name,
      accent: data.accent,
      status: statusLabel(data.status),
      oneLiner: data.oneLiner,
      stack: data.stack,
      logo: data.logo ? await dataUri(data.logo) : undefined,
    }),
  );
};
