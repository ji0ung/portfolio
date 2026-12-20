import { useState } from 'react';
import { Button, useToast, SectionHeader } from '../components/ui';
import { profile } from '../data';

export function Contact() {
  const toast = useToast();
  const [showPhone, setShowPhone] = useState(false);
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
      <SectionHeader title="연락처" sub="프로젝트, 채용 제안, 포트폴리오 관련 질문 모두 환영합니다. 아래 이메일이나 전화로 편하게 연락해 주세요." />
      <div className="contact-card contact-main">
        <dl className="contact-rows">
          <div>
            <dt>이메일</dt>
            <dd className="selectable"><a href={'mailto:' + profile.email}>{profile.email}</a></dd>
          </div>
          <div>
            <dt>전화</dt>
            <dd className="selectable">
              {showPhone ? (
                <a href={'tel:' + profile.phone.replace(/-/g, '')}>{profile.phone}</a>
              ) : (
                <button type="button" className="link-reveal" onClick={() => setShowPhone(true)}>연락처 보기</button>
              )}
            </dd>
          </div>
        </dl>
        <div className="row wrap">
          <Button className="glow" icon="mail" href={'mailto:' + profile.email}>바로 연락하기</Button>
          <Button variant="secondary" icon="copy" onClick={copy}>이메일 복사</Button>
          {showPhone ? (
            <Button variant="text" href={'tel:' + profile.phone.replace(/-/g, '')}>전화 걸기</Button>
          ) : (
            <Button variant="text" onClick={() => setShowPhone(true)}>연락처 보기</Button>
          )}
        </div>
      </div>
      {links.some((l) => l.url) && (
        <div className="contact-card">
          <h2 className="h3">링크</h2>
          <ul className="link-list">
            {links.filter((l) => l.url).map((l) => (
              <li key={l.label}>
                <span className="body-strong">{l.label}</span>
                <a href={l.url} target="_blank" rel="noreferrer">{l.url}</a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
