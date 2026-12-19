import { useEffect, useRef, useState } from 'react';
import { Layout } from './components/Layout';
import { SideToc } from './components/SideToc';
import { ToastProvider } from './components/ui';
import { TIMING, useReducedMotion } from './lib/motion';
import { currentPath, useRoute } from './lib/router';
import { isHomePath, isSection, scrollToSection, type SectionId } from './lib/sections';
import { CaseStudy } from './pages/CaseStudy';
import { Home } from './pages/Home';

// Two kinds of page: the one-page home (all sections), and a case study per project.
const pageKey = (path: string) => (path.startsWith('work/') ? path : 'home');

export function App() {
  const path = useRoute();
  const reduced = useReducedMotion();
  const key = pageKey(path);
  const [shown, setShown] = useState(key);
  const [leaving, setLeaving] = useState(false);
  const [active, setActive] = useState<SectionId | ''>('');
  const first = useRef(true);

  // Page change (home <-> case study): quick cross-fade.
  useEffect(() => {
    if (key === shown) return;
    const swap = () => { setShown(key); setLeaving(false); };
    if (reduced) { swap(); return; }
    setLeaving(true);
    const t = window.setTimeout(swap, TIMING.pageOut);
    return () => clearTimeout(t);
  }, [key, shown, reduced]);

  // After a page is shown, or when the route points at another section: go to the right place.
  useEffect(() => {
    if (shown !== key) return;
    const justLoaded = first.current;
    first.current = false;
    if (shown !== 'home') { scrollTo(0, 0); document.getElementById('main')?.focus({ preventScroll: true }); return; }
    if (isSection(path)) {
      // wait a frame so the section exists and has its final position
      requestAnimationFrame(() => scrollToSection(path, false));
    } else if (!justLoaded) scrollTo(0, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown]);

  // On the home page, links to sections scroll instead of reloading the route.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as Element).closest?.('a[href^="#/"], a[href="#"]');
      if (!a) return;
      const to = (a.getAttribute('href') ?? '').replace(/^#\/?/, '');
      if (!isHomePath(to) || !isHomePath(currentPath())) return;
      e.preventDefault();
      history.replaceState(null, '', '#/' + to);
      scrollToSection(isSection(to) ? to : '');
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const navActive: SectionId | '' = shown === 'home' ? active : 'work';
  return (
    <ToastProvider>
      <Layout active={navActive}>
        <div className={leaving ? 'page is-leaving' : 'page'} key={shown}>
          {shown === 'home' ? <Home onSection={setActive} /> : <CaseStudy id={shown.slice(5)} />}
        </div>
      </Layout>
      {shown === 'home' && <SideToc active={active} />}
    </ToastProvider>
  );
}
