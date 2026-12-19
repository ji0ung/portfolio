import type { ChartSpec } from '../data';

const fmt = (v: number, d = 0) => v.toLocaleString('ko-KR', { minimumFractionDigits: d, maximumFractionDigits: d });

// 0에서 시작하는 막대만 그립니다. 값은 막대 위에 직접 적고, 같은 값을 표로도 제공합니다.
export function Chart({ spec }: { spec: ChartSpec }) {
  if (spec.kind === 'hbars') {
    return (
      <figure className="viz">
        <figcaption className="viz-title">{spec.title}</figcaption>
        <ul className="viz-h">
          {spec.rows.map((r) => (
            <li key={r.label} title={`${r.label}: ${r.display}${r.detail ? ' (' + r.detail + ')' : ''}`}>
              <span className="viz-h-label">{r.label}</span>
              <span className="viz-h-track"><span className="viz-h-fill" style={{ width: Math.min(100, (r.value / spec.max) * 100) + '%' }} /></span>
              <span className="viz-h-val">{r.display}{r.detail ? <small> · {r.detail}</small> : null}</span>
            </li>
          ))}
        </ul>
        {spec.note ? <p className="caption muted viz-note">{spec.note}</p> : null}
      </figure>
    );
  }
  const all = spec.groups.flatMap((g) => g.values).concat(spec.band ? [spec.band.max] : []);
  const top = Math.max(...all) * 1.15;
  const d = spec.decimals ?? 0;
  const pct = (v: number) => (v / top) * 100;
  return (
    <figure className="viz">
      <figcaption className="viz-title">{spec.title}</figcaption>
      {spec.series.length > 1 ? (
        <ul className="viz-legend" aria-label="범례">
          {spec.series.map((n, i) => (
            <li key={n}><i className={'viz-sw s' + i} />{n}</li>
          ))}
        </ul>
      ) : null}
      {spec.band ? (
        <p className="caption muted viz-band-label">
          <span className="viz-band-sw" aria-hidden="true" /> {spec.band.label} {fmt(spec.band.min, d)}~{fmt(spec.band.max, d)}{spec.unit}
        </p>
      ) : null}
      <div className="viz-v" role="img" aria-label={`${spec.title}: ` + spec.groups.map((g) => `${g.label} ${g.values.map((v) => fmt(v, d) + spec.unit).join(', ')}`).join(' / ')}>
        {spec.band ? (
          <span className="viz-band" style={{ bottom: pct(spec.band.min) + '%', height: pct(spec.band.max) - pct(spec.band.min) + '%' }} />
        ) : null}
        {spec.groups.map((g) => (
          <div className="viz-g" key={g.label}>
            <div className="viz-bars">
              {g.values.map((v, i) => (
                <div className="viz-col" key={i} title={`${g.label} · ${spec.series[i] ?? ''}: ${fmt(v, d)}${spec.unit}`}>
                  <span className="viz-num">{fmt(v, d)}<small>{spec.unit}</small></span>
                  <span className={'viz-bar s' + (spec.series.length === 1 ? 1 : i)} style={{ height: pct(v) + '%' }} />
                </div>
              ))}
            </div>
            <span className="viz-cat">{g.label}</span>
          </div>
        ))}
      </div>
      {spec.note ? <p className="caption muted viz-note">{spec.note}</p> : null}
      <details className="viz-table">
        <summary className="caption muted">표로 보기</summary>
        <table>
          <thead><tr><th scope="col" />{spec.series.map((n) => <th scope="col" key={n}>{n}</th>)}</tr></thead>
          <tbody>
            {spec.groups.map((g) => (
              <tr key={g.label}><th scope="row">{g.label}</th>{g.values.map((v, i) => <td key={i}>{fmt(v, d)}{spec.unit}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}
