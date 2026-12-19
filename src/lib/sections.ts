// The home page is one long page. These are its sections, in order; the nav scrolls to them.
// Hash routes '#/about', '#/work', '#/system', '#/contact' all show the home page at that section,
// so a link to a section can be shared. Only '#/work/<id>' is a separate page.
export const SECTION_IDS = ['about', 'work', 'system', 'contact'] as const;
export type SectionId = (typeof SECTION_IDS)[number];
export const isSection = (p: string): p is SectionId => (SECTION_IDS as readonly string[]).includes(p);
export const isHomePath = (p: string) => p === '' || isSection(p);

export function scrollToSection(id: SectionId | '', smooth = true) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior: ScrollBehavior = smooth && !reduce ? 'smooth' : 'auto';
  if (id === '') { scrollTo({ top: 0, behavior }); return; }
  const el = document.getElementById('s-' + id);
  if (!el) return;
  el.scrollIntoView({ behavior, block: 'start' });
  el.focus({ preventScroll: true });
}
