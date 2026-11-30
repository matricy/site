export const SITE_TITLE = 'matricy';
export const SITE_DESCRIPTION = 'Compilers, games, and tools built by hand';
export const SITE_URL = process.env.SITE_URL || 'https://matricy.tech';

export const PORTRAIT: { light: string; dark?: string } | undefined = {
  light: '/portrait-light.webp',
  dark: '/portrait-dark.webp',
};

export const LINKS = [
  { label: 'X', href: 'https://x.com/matricy_' },
  { label: 'GitHub', href: 'https://github.com/matricy' },
  { label: 'Codeberg', href: 'https://codeberg.org/matricy' },
];
