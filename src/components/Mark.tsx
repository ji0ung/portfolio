export function Mark({ className, text, logo }: { className: string; text: string; logo?: string }) {
  if (logo) {
    return (
      <span className={className + ' has-logo'} aria-hidden="true">
        <img src={logo} alt="" draggable={false} />
      </span>
    );
  }
  return <span className={className} aria-hidden="true">{text}</span>;
}
