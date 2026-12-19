import illCreative from '../assets/ill-creative.svg';
import illCrm from '../assets/ill-crm.svg';
import illGrowth from '../assets/ill-growth.svg';
import thumbDarkCreative from '../assets/thumb-dark-creative.webp';
import thumbDarkCrm from '../assets/thumb-dark-crm.webp';
import thumbDarkGrowth from '../assets/thumb-dark-growth.webp';
import thumbCreative from '../assets/thumb-creative.webp';
import thumbCrm from '../assets/thumb-crm.webp';
import thumbGrowth from '../assets/thumb-growth.webp';
import { type Project } from '../data';

// Vector illustrations drawn for this project, and 3D thumbnails generated with Figma AI (see ASSETS.md).
// Both are decorative: the title carries the meaning.
export const illustration: Record<Project['category'], string> = { growth: illGrowth, creative: illCreative, crm: illCrm };
export const thumbnail: Record<Project['category'], string> = { growth: thumbGrowth, creative: thumbCreative, crm: thumbCrm };

// Dark versions for the featured cards (Figma AI, see ASSETS.md).
export const thumbnailDark: Record<Project['category'], string> = { growth: thumbDarkGrowth, creative: thumbDarkCreative, crm: thumbDarkCrm };

// A project's own representative image, so published cards for the same category don't all
// show the same generic illustration. Priority: an explicit p.thumb (curated — small, legible,
// not a dense internal screenshot) > the first section image (fallback for projects that
// haven't been given a curated thumb yet) > the category illustration.
export function projectThumb(p: Project, dark = false): string {
  if (p.thumb) return p.thumb;
  for (const s of p.sections) {
    if (s.images && s.images[0]) return s.images[0].src;
  }
  return dark ? thumbnailDark[p.category] : thumbnail[p.category];
}
