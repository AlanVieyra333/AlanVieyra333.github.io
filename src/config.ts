export const SITE_NAME = 'Professional Portfolio' as const;
export const SITE_TAGLINE = 'DevOps/SRE · Full Stack · Applied AI' as const;
export const OWNER_NAME = 'Professional Engineer' as const;
export const OWNER_ROLE = 'DevOps/SRE Engineer' as const;
export const SITE_URL = 'https://alanvieyra333.github.io' as const;
export const OG_IMAGE = \`${SITE_URL}/og.svg\` as const;
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const CONTACT = { email: '', emailSubject: '' } as const;
export const CONTACT_LINKS = { email: '' } as const;
export const IS_CONTACT_CONFIGURED = false;
export function canonicalUrl(path: string): string {
 const normalized = path === '/' ? '/' : \`/\${path.replace(/^\\/+/, '').replace(/\\/+$/, '')}/\`;
 return \`\${SITE_URL}\${normalized}\`;
}
