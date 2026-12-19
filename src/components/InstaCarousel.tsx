import { profile, type Project } from '../data';
import { ShuffleDeck } from './CardDeck';

// Instagram feed creatives (4:5) shown as a card-shuffle deck: each variant is one card,
// so comparing A, B and C is a matter of flipping through the stack.
// The creatives are drawn with the design system's tokens, not images.
export function InstaDeck({ creatives }: { creatives: NonNullable<Project['creatives']> }) {
  return (
    <div className="insta">
      <div className="insta-head">
        <span className="insta-avatar" aria-hidden="true" />
        <span>
          <b>{profile.instagram || '[계정]'}</b>
          <small>광고 · 콘셉트 소재</small>
        </span>
      </div>
      <ShuffleDeck
        className="insta-deck"
        count={creatives.length}
        label="인스타그램 광고 소재 변주"
        titleOf={(i) => creatives[i].variant}
        cardClass={(i) => 'creative v' + (i % 3)}
        renderCard={(i) => {
          const c = creatives[i];
          return (
            <>
              <span className="creative-variant">{c.variant}</span>
              <div className="creative-copy">
                <p className="creative-hook">{c.hook}</p>
                <p className="creative-body">{c.body}</p>
                <span className="creative-cta">{c.cta}</span>
              </div>
            </>
          );
        }}
      />
    </div>
  );
}
