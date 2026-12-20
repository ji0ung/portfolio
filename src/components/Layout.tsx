import { useEffect, useRef, useState, type ReactNode } from 'react';
import { contents, profile } from '../data';
import { Link } from '../lib/router';
import { IconButton } from './ui';

const links = contents.map((c) => ({ to: c.to, label: c.title }));

function useTheme() {
  // Always defaults to light regardless of the device's system theme, so mobile
  // (often set to dark at the OS level) matches desktop instead of forking per device.
  // There is currently no in-page toggle, so this only changes if localStorage['theme'] is set.
  const [dark, setDark] = useState(() => {
    try {
      const saved = localStorage.getItem('theme');
      if (saved) return saved === 'dark';
    } catch {
      /* storage may be unavailable */
    }
    return false;
  });
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    } catch {
      /* ignore */
    }
  }, [dark]);
  return [dark, setDark] as const;
}

export function Layout({ active, children }: { active: string; children: ReactNode }) {
  useTheme();
  const [open, setOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector('a')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        menuBtn.current?.focus();
      }
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open]);

  const section = active;
  return (
    <>
      <a className="skip" href="#main">본문으로 건너뛰기</a>
      <header className="nav">
        <Link to="" className="nav-name">
          {profile.year} Portfolio
        </Link>
        <nav className="nav-links" aria-label="주요 메뉴">
          {links.map((l) => (
            <Link key={l.to} to={l.to} aria-current={section === l.to ? 'true' : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="nav-tools">
          <IconButton ref={menuBtn} icon={open ? 'close' : 'menu'} label={open ? '메뉴 닫기' : '메뉴 열기'} className="nav-menu-btn" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)} />
        </div>
      </header>
      <div id="mobile-menu" ref={panel} className={open ? 'mobile-menu is-open' : 'mobile-menu'} hidden={!open} onClick={() => setOpen(false)}>
        <nav aria-label="모바일 메뉴">
          {links.map((l) => (
            <Link key={l.to} to={l.to} aria-current={section === l.to ? 'true' : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <footer className="footer">
        <span>
          {profile.name} · {profile.role}
        </span>
        <span>"정리 중" 표시가 있는 사례는 제목과 요약만 공개하며, 확인된 수치만 싣습니다.</span>
        <span>마지막 업데이트 · 2026.12</span>
      </footer>
    </>
  );
}
