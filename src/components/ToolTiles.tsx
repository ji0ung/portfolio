import { useEffect, useRef } from 'react';
import { siClaude, siFigma, siGithub, siGoogleadmob, siGooglesheets, siKibana, siNotion, siRedash } from 'simple-icons';
import { about } from '../data';
import { Icon } from './ui';

// Brand marks come from Simple Icons (CC0). Each mark belongs to its owner and is shown only to name a tool in use.
// Colours are the brands' own, except Kibana (lightened a little).
const LOGO: Record<string, { path: string; color: string }> = {
  figma: { path: siFigma.path, color: '#' + siFigma.hex },
  redash: { path: siRedash.path, color: '#' + siRedash.hex },
  kibana: { path: siKibana.path, color: '#37b8c4' },
  admob: { path: siGoogleadmob.path, color: '#' + siGoogleadmob.hex },
  sheets: { path: siGooglesheets.path, color: '#' + siGooglesheets.hex },
  notion: { path: siNotion.path, color: 'var(--color-text-primary)' },
  github: { path: siGithub.path, color: 'var(--color-text-primary)' },
  claude: { path: siClaude.path, color: '#' + siClaude.hex },
};

// Tools as a grid of light tiles: mark, name, what it was used for and in which project. A tile is grey at rest; on hover, focus or press it lights up
// in the tool's own colour and leans toward the cursor. When the grid first comes into view, a light
// runs across the tiles once.
export function ToolTiles() {
  const root = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const el = root.current!;
    // the first-view light sequence (random order) is started by the script in index.html
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let last: HTMLElement | null = null;
    const reset = (t: HTMLElement | null) => { t?.style.setProperty('--tx', '0'); t?.style.setProperty('--ty', '0'); };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const t = (e.target as Element).closest?.('.tile') as HTMLElement | null;
      if (t !== last) { reset(last); last = t; }
      if (!t) return;
      const r = t.getBoundingClientRect();
      t.style.setProperty('--tx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      t.style.setProperty('--ty', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    };
    const onLeave = () => { reset(last); last = null; };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => { el.removeEventListener('pointermove', onMove); el.removeEventListener('pointerleave', onLeave); };
  }, []);

  return (
    <ul className="tiles" ref={root}>
      {about.tools.map((t, i) => {
        const logo = t.logo ? LOGO[t.logo] : undefined;
        return (
          <li className="tile" key={t.name} tabIndex={0} style={{ ['--c' as string]: logo?.color ?? '#8fb0ff', ['--i' as string]: i }}>
            <span className="tile-face">
              <span className="tile-mark" aria-hidden="true">
                {logo ? (
                  <svg viewBox="0 0 24 24" width="36" height="36" fill="currentColor"><path d={logo.path} /></svg>
                ) : (
                  <Icon name={t.icon} size={36} />
                )}
              </span>
              <span className="tile-name">
                {t.name}
                {t.level && <span className="tile-level">{t.level}</span>}
              </span>
              {t.use && (
                <span className="tile-use">
                  {t.use}
                  <span className="tile-where">{t.where}</span>
                </span>
              )}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
