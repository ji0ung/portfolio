import worxphere from './assets/logos/worxphere.webp';
import daangn from './assets/logos/daangn.webp';
import buzzni from './assets/logos/buzzni.webp';
import pixo from './assets/logos/pixo.webp';

// Company logos supplied by the owner. Each one stays a trademark of its company.
export const companyLogo: Record<string, string | undefined> = { worxphere, pixo, buzzni };

export function orgLogo(org: string): string | undefined {
  if (org.startsWith('웍스피어')) return worxphere;
  if (org.startsWith('픽소')) return pixo;
  if (org.startsWith('버즈니')) return buzzni;
  if (org.startsWith('당근')) return daangn;
  return undefined;
}
