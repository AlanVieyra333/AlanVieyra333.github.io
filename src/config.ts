/**
 * Configuración del sitio.
 *
 * Esta es la única fuente de verdad para los datos de contacto, el
 * dominio canónico, los enlaces sociales y la identidad del proyecto
 * editorial. Cualquier valor aquí se propaga al Navbar, al Footer, a los
 * metadatos por página, al sitemap y al archivo de robots.
 *
 * `IS_CONTACT_CONFIGURED` es una verificación en tiempo de ejecución
 * que muestra un aviso en la sección de Contacto cuando los datos están
 * vacíos. NO bloquea el build: la protección de despliegue real la da la
 * revisión de este archivo antes de hacer commit.
 *
 * Los íconos de las redes sociales y de los canales de contacto
 * viven en archivos separados (`@/socials` y `@/contactChannels`)
 * para que `react-refresh` pueda hacer HMR de componentes sin
 * que se queje de mezclar componentes y constantes.
 */

export const SITE_NAME = 'Professional Portfolio' as const;
export const SITE_TAGLINE = 'DevOps/SRE · Full Stack · Applied AI' as const;
export const OWNER_NAME = 'Professional Engineer' as const;
export const OWNER_ROLE = 'DevOps/SRE Engineer' as const;

/** Rol principal, como lo presenta la matriz de énfasis de los perfiles. */
export const OWNER_ROLE = 'DevOps/SRE Engineer' as const;

/** Dominio canónico del sitio. Sin slash final. */
export const SITE_URL = 'https://alanvieyra333.github.io' as const;
/**
 * Imagen social (1200×630). Apunta a la versión SVG que sí está
 * versionada; la mayoría de los unfurlers modernos la renderizan.
 */
export const OG_IMAGE = `${SITE_URL}/og.svg` as const;
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

export const CONTACT = { email: '', emailSubject: '' } as const;
export const CONTACT_LINKS = { email: '' } as const;
export const IS_CONTACT_CONFIGURED = false;

/** Utilizado por PageMeta para normalizar URLs canónicas (sin doble slash, con trailing slash donde aplica). */
export function canonicalUrl(path: string): string {
  const normalized = path === '/' ? '/' : `/${path.replace(/^\/+/, '').replace(/\/+$/, '')}/`;
  return `${SITE_URL}${normalized}`;
}
