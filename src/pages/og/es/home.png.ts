import type { APIRoute } from 'astro';
import { homeSvg, svgToPng } from '../../../lib/og';
import { getSite } from '../../../data/site';

export const GET: APIRoute = async () => {
  const site = getSite('es');
  return svgToPng(
    homeSvg({
      kicker: 'PAGOS × AGENTES DE IA',
      name: site.name,
      role: site.role,
      focus: site.focus,
      lines: [
        'Construyo sistemas de pago donde un error cuesta dinero,',
        'y las herramientas de IA con las que mi equipo los construye.',
      ],
      location: site.location,
    }),
  );
};
