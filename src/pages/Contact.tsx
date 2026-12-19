import { Button, useToast, SectionHeader } from '../components/ui';
import { profile } from '../data';

export function Contact() {
  const toast = useToast();
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      toast('이메일 주소를 복사했습니다');
    } catch {
      toast('복사하지 못했습니다. 주소를 직접 선택해 복사해 주세요');
    }
  };
  const links = [
    { label: 'LinkedIn', url: profile.linkedin },
    { label: 'Instagram', url: profile.instagram },
  ];
  return (
    <section className="section">
      <SectionHeader title="연락처" sub="지표를 보고 가설을 세운 뒤 화면과 광고 소재로 검증하는 그로스 디자이너 역할에 관심이 있습니다." />
      <div className="contact-card contact-main">
        <dl className="contact-rows">
          <div>
            <dt>이메일</dt>
            <dd className="selectable"><a href={'mailto:' + profile.email}>{profile.email}</a></dd>
          </div>
          <div>
            <dt>전화</dt>
            <dd className="selectable"><a href={'tel:' + profile.phone.replace(/-/g, '')}>{profile.phone}</a></dd>
          </div>
        </dl>
        <div className="row wrap">
          <Button className="glow" icon="mail" href={'mailto:' + profile.email}>바로 연락하기</Button>
          <Button variant="secondary" icon="copy" onClick={copy}>이메일 복사</Button>
          <Button variant="text" href={'tel:' + profile.phone.replace(/-/g, '')}>전화 걸기</Button>
        </div>
      </div>
      <div className="contact-card">
        <h2 className="h3">링크</h2>
        <ul className="link-list">
          {links.map((l) => (
            <li key={l.label}>
              <span className="body-strong">{l.label}</span>
              {l.url ? (
                <a href={l.url} target="_blank" rel="noreferrer">{l.url}</a>
              ) : (
                <span className="body muted">입력 필요 · <code>src/data.ts</code></span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
