// Arrow keys move one section at a time on the home page.
// ArrowDown / ArrowUp go to the next / previous <section>; ArrowRight / ArrowLeft go to the next / previous main menu item,
// except on the first screen, where they turn the cards of the key visual.
// Left alone when a form field, tab list, menu or the card deck has focus, or when a modifier key is held.
import { SECTION_IDS, scrollToSection } from './sections';

const NAV = 64;

export function installSectionKeys(root: HTMLElement) {
  const onKey = (e: KeyboardEvent) => {
    if (!['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.defaultPrevented) return;
    const t = e.target as HTMLElement | null;
    if (t?.closest?.('input, textarea, select, [contenteditable], [role="tablist"], [role="menu"], [role="listbox"], .deck')) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      // first screen: left / right turn the contents cards (the same as the previous / next buttons)
      const hero = root.querySelector<HTMLElement>('.hero');
      if (hero && hero.getBoundingClientRect().bottom > innerHeight * 0.5) {
        const btn = hero.querySelector<HTMLButtonElement>(`.deck-foot button[aria-label="${e.key === 'ArrowRight' ? '다음 카드' : '이전 카드'}"]`);
        if (btn) { e.preventDefault(); btn.click(); return; }
      }
      // left / right: previous / next main menu item (처음 → 소개 → 프로젝트 → 디자인 시스템 → 연락처)
      const line = innerHeight * 0.4;
      let cur = -1;
      SECTION_IDS.forEach((id, i) => { const el = document.getElementById('s-' + id); if (el && el.getBoundingClientRect().top <= line) cur = i; });
      const next = cur + (e.key === 'ArrowRight' ? 1 : -1);
      if (next >= SECTION_IDS.length || next < -1) return;
      e.preventDefault();
      if (next === -1) { history.replaceState(null, '', '#/'); scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); return; }
      history.replaceState(null, '', '#/' + SECTION_IDS[next]);
      scrollToSection(SECTION_IDS[next], true);
      return;
    }
    const tops = Array.from(root.querySelectorAll<HTMLElement>('section, [data-stop]'))
      .filter((s) => s.hasAttribute('data-stop') || s.offsetParent !== null)
      .map((s) => Math.round(s.getBoundingClientRect().top + scrollY - NAV) + (s.hasAttribute('data-stop') ? 2 : 0))
      .sort((a, b) => a - b);
    if (!tops.length) return;
    const y = scrollY;
    const target = e.key === 'ArrowDown' ? tops.find((p) => p > y + 8) : [...tops].reverse().find((p) => p < y - 8);
    if (target === undefined) return; // past the last or first section: let the browser scroll
    e.preventDefault();
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollTo({ top: Math.max(0, target), behavior: smooth ? 'smooth' : 'auto' });
  };
  addEventListener('keydown', onKey);
  return () => removeEventListener('keydown', onKey);
}
