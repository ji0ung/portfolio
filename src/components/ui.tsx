import { createContext, forwardRef, useCallback, useContext, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from 'react';

// ---------- Icons: one original set, 24px grid, 1.75 stroke, round caps ----------
const paths = {
  arrowRight: 'M5 12h14M13 6l6 6-6 6',
  arrowLeft: 'M19 12H5M11 6l-6 6 6 6',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6L6 18',
  sun: 'M12 4V2M12 22v-2M4 12H2M22 12h-2M6.3 6.3L4.9 4.9M19.1 19.1l-1.4-1.4M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4M12 16a4 4 0 100-8 4 4 0 000 8z',
  moon: 'M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z',
  copy: 'M9 9h10v10H9zM5 15V5h10',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  folder: 'M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z',
  chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  image: 'M4 5h16v14H4zM4 15l4-4 4 4 3-3 5 5M9 9.5a1 1 0 100-2 1 1 0 000 2z',
  mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z',
  arrowUp: 'M12 19V5M6 11l6-6 6 6',
  arrowUpRight: 'M7 17L17 7M9 7h8v8',
  arrowDown: 'M12 5v14M6 13l6 6 6-6',
  bulb: 'M9 18h6M10 21h4M12 3a6 6 0 00-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0012 3z',
  flask: 'M9 3h6M10 3v6l-5 9a2 2 0 001.8 3h10.4A2 2 0 0019 18l-5-9V3M7.5 15h9',
  pen: 'M4 20l4-1 11-11-3-3L5 16l-1 4zM14 6l3 3',
  play: 'M7 5l12 7-12 7z',
  loop: 'M4 12a8 8 0 0114-5.3L20 9M20 4v5h-5M20 12a8 8 0 01-14 5.3L4 15M4 20v-5h5',
} as const;
export type IconName = keyof typeof paths;
export const iconNames = Object.keys(paths) as IconName[];

export function Icon({ name, size = 24 }: { name: IconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

// ---------- Button ----------
type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'text'; href?: string; icon?: IconName };
export function Button({ variant = 'primary', href, icon, className = '', children, ...rest }: ButtonProps) {
  const cls = `btn btn-${variant} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {icon && <Icon name={icon} size={20} />}
    </>
  );
  if (href) return <a className={cls} href={href}>{inner}</a>;
  return <button type="button" className={cls} {...rest}>{inner}</button>;
}

export const IconButton = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement> & { icon: IconName; label: string }>(
  function IconButton({ icon, label, className = '', ...rest }, ref) {
    return (
      <button ref={ref} type="button" className={`icon-btn ${className}`} aria-label={label} title={label} {...rest}>
        <Icon name={icon} size={20} />
      </button>
    );
  },
);

// ---------- Chip (filter toggle), Tag (static label) ----------
export function Chip({ selected, children, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { selected: boolean }) {
  return (
    <button type="button" className="chip" aria-pressed={selected} {...rest}>
      {selected && <Icon name="check" size={16} />}
      {children}
    </button>
  );
}
export const Tag = ({ children }: { children: ReactNode }) => <span className="tag">{children}</span>;

// ---------- Metric card: the value is never invented ----------
export function MetricCard({ label, value }: { label: string; value?: string }) {
  return (
    <div className="metric">
      <div className={value ? 'metric-value' : 'metric-value is-empty'}>{value ?? '입력 필요'}</div>
      <div className="metric-label">{label}</div>
    </div>
  );
}

// ---------- Tabs: arrow keys move between tabs ----------
export function Tabs({ tabs, value, onChange, label }: { tabs: { id: string; label: string }[]; value: string; onChange: (id: string) => void; label: string }) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const move = (i: number) => {
    const n = (i + tabs.length) % tabs.length;
    onChange(tabs[n].id);
    refs.current[n]?.focus();
  };
  return (
    <div className="tabs" role="tablist" aria-label={label}>
      {tabs.map((t, i) => (
        <button
          key={t.id}
          ref={(el) => (refs.current[i] = el)}
          role="tab"
          type="button"
          id={'tab-' + t.id}
          aria-selected={value === t.id}
          aria-controls={'panel-' + t.id}
          tabIndex={value === t.id ? 0 : -1}
          className="tab"
          onClick={() => onChange(t.id)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') move(i + 1);
            else if (e.key === 'ArrowLeft') move(i - 1);
            else if (e.key === 'Home') move(0);
            else if (e.key === 'End') move(tabs.length - 1);
          }}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

// ---------- Toast ----------
const ToastCtx = createContext<(msg: string) => void>(() => {});
export const useToast = () => useContext(ToastCtx);
export function ToastProvider({ children }: { children: ReactNode }) {
  const [msg, setMsg] = useState('');
  const timer = useRef(0);
  const show = useCallback((m: string) => {
    setMsg(m);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMsg(''), 2400);
  }, []);
  return (
    <ToastCtx.Provider value={show}>
      {children}
      <div className={msg ? 'toast is-on' : 'toast'} role="status" aria-live="polite">
        {msg}
      </div>
    </ToastCtx.Provider>
  );
}

// Phone number, shown only after a click (spam/crawling mitigation on the public page).
// Renders as a <button> until clicked, then swaps to the real tel: link; the caller's own
// "a"-scoped CSS also targets "button" so the two states share one look.
export function PhoneReveal({ phone, label = '연락처 보기' }: { phone: string; label?: string }) {
  const [shown, setShown] = useState(false);
  if (shown) {
    return (
      <a href={'tel:' + phone.replace(/-/g, '')}>
        <Icon name="phone" size={18} />
        {phone}
      </a>
    );
  }
  return (
    <button type="button" onClick={() => setShown(true)}>
      <Icon name="phone" size={18} />
      {label}
    </button>
  );
}

// Section header: one large title, an optional trailing detail on the same line, and an optional subheading.
// Modelled on the section headers of iOS (title + trailing accessory) and Material 3 (title + trailing action),
// and the heading + subheading pair of Figma's Simple Design System. No uppercase kicker above the title.
export function SectionHeader({ title, detail, sub, id, children }: { title: string; detail?: ReactNode; sub?: string; id?: string; children?: ReactNode }) {
  return (
    <header className="sh">
      <div className="sh-row">
        <h2 className="sh-title" id={id}>{title}</h2>
        {detail !== undefined && <span className="sh-detail">{detail}</span>}
        {children && <span className="sh-action">{children}</span>}
      </div>
      {sub && <p className="sh-sub">{sub}</p>}
    </header>
  );
}
