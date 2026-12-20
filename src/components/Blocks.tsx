import type { Block } from '../data';

// 사례 본문을 글 대신 카드, 단계, 수치 타일로 보여 줍니다.
export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        if (b.kind === 'stats')
          return (
            <ul className="bk-stats" key={i}>
              {b.items.map((it) => (
                <li key={it.label}>
                  <b>{it.value}</b>
                  <span>{it.label}</span>
                  {it.sub ? <small>{it.sub}</small> : null}
                </li>
              ))}
            </ul>
          );
        if (b.kind === 'cards')
          return (
            <ul className="bk-cards" key={i}>
              {b.items.map((it) => (
                <li key={it.title}>
                  {it.tag ? <em>{it.tag}</em> : null}
                  <b>{it.title}</b>
                  <p>{it.text}</p>
                </li>
              ))}
            </ul>
          );
        if (b.kind === 'steps')
          return (
            <ol className="bk-steps" key={i}>
              {b.items.map((it, n) => (
                <li key={it.title}>
                  <i aria-hidden="true">{n + 1}</i>
                  <div>
                    <b>{it.title}</b>
                    <p>{it.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          );
        if (b.kind === 'flow')
          return (
            <ol className="bk-flow" key={i}>
              {b.items.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ol>
          );
        if (b.kind === 'compare')
          return (
            <div className="bk-compare" key={i}>
              <div className="is-before">
                <b>{b.before.title}</b>
                <ul>{b.before.items.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
              <div className="is-after">
                <b>{b.after.title}</b>
                <ul>{b.after.items.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
            </div>
          );
        if (b.kind === 'tour')
          return (
            <ul className="bk-tour" key={i}>
              {b.items.map((it, n) => (
                <li key={it.title} className={n % 2 ? 'is-flip' : ''}>
                  <i aria-hidden="true">{String(n + 1).padStart(2, '0')}</i>
                  <div className={'bk-tour-media' + (it.aspect === 'square' ? ' is-square' : '')}>
                    {it.media.type === 'video' ? (
                      <video
                        src={it.media.src}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="metadata"
                      />
                    ) : (
                      <div className="bk-tour-flow">
                        {it.media.frames.map((f, fi) => (
                          <img key={f} src={f} alt="" loading="lazy" className="crop-reveal" style={{ ['--d' as string]: `${fi * 60}ms` }} />
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="bk-tour-copy">
                    <b>{it.title}</b>
                    <p>{it.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          );
        return (
          <p className="bk-callout" key={i}>
            <em>{b.label}</em>
            {b.text}
          </p>
        );
      })}
    </>
  );
}
