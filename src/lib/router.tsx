import { useEffect, useState, type AnchorHTMLAttributes } from 'react';

// Hash routing: works on GitHub Pages without a 404 fallback, and on a sub-path.
// Routes: '' | 'work' | 'work/<id>' | 'system' | 'contact'
export function currentPath(): string {
  return location.hash.replace(/^#\/?/, '');
}

export function useRoute(): string {
  const [path, setPath] = useState(currentPath);
  useEffect(() => {
    const on = () => setPath(currentPath());
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  return path;
}

export function navigate(to: string) {
  location.hash = '/' + to;
}

export function Link({ to, ...rest }: { to: string } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a href={'#/' + to} {...rest} />;
}
