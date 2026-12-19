import { useEffect, useState } from 'react';
import { contents } from '../data';
import { Icon } from './ui';

// A floating table of contents on the right, like the one in Notion: short dashes that mark
// where you are; hovering or focusing them opens the list. It can be hidden and shown again,
// and the choice is remembered. On small screens it is a button at the bottom right.
export function SideToc({ active }: { active: string }) {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(() => {
    try { return localStorage.getItem('toc-hidden') === '1'; } catch { return false; }
  });

  useEffect(() => {
    const onScroll = () => setVisible(scrollY > innerHeight * 0.6);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open]);

  const setHide = (v: boolean) => {
    setHidden(v);
    setOpen(false);
    try { localStorage.setItem('toc-hidden', v ? '1' : '0'); } catch { /* storage may be unavailable */ }
  };
  const items = [{ to: '', title: '처음' }, ...contents.map((c) => ({ to: c.to, title: c.title }))];
  const cls = ['stoc', visible ? 'is-visible' : '', open ? 'is-open' : '', hidden ? 'is-hidden' : ''].join(' ');

  if (hidden) {
    return (
      <aside className={cls} aria-label="페이지 목차">
        <button type="button" className="stoc-show" onClick={() => setHide(false)} tabIndex={visible ? 0 : -1}>
          <Icon name="menu" size={18} /> 목차 보기
        </button>
      </aside>
    );
  }
  return (
    <aside className={cls} aria-label="페이지 목차">
      <nav className="stoc-panel" onClick={() => setOpen(false)}>
        <div className="stoc-head">
          <span>목차</span>
          <button type="button" onClick={(e) => { e.stopPropagation(); setHide(true); }} tabIndex={visible ? 0 : -1}>숨기기</button>
        </div>
        {items.map((it) => (
          <a key={it.to} href={'#/' + it.to} aria-current={active === it.to ? 'true' : undefined} tabIndex={visible ? 0 : -1}>
            {it.title}
          </a>
        ))}
      </nav>
      <div className="stoc-rail" aria-hidden="true">
        {items.map((it) => (
          <span key={it.to} className={active === it.to ? 'is-on' : ''} />
        ))}
      </div>
      <button type="button" className="stoc-fab" aria-expanded={open} onClick={() => setOpen(!open)} tabIndex={visible ? 0 : -1}>
        <Icon name={open ? 'close' : 'menu'} size={18} /> 목차
      </button>
    </aside>
  );
}
