import type { APIRoute } from 'astro';
import { stackSvg } from '../../lib/profile';
import { profileSite, svgResponse } from '../../lib/profile-data';

export const GET: APIRoute = () => svgResponse(stackSvg(profileSite().stackGroups));
