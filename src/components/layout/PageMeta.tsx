import { useLocation } from 'react-router-dom';
import { site } from '@/config/site';

interface PageMetaProps {
  title: string;
  description?: string;
  /** Imagen para vistas previas (por defecto la del sitio). */
  image?: string;
  /** Páginas que no deben aparecer en Google (ej. 404). */
  noIndex?: boolean;
}

/**
 * Título, descripción, canonical y Open Graph por página (React 19 los coloca en <head>).
 * Nota: Google ejecuta JavaScript y los lee; WhatsApp/Facebook no (usan los de index.html).
 */
export function PageMeta({
  title,
  description = site.tagline,
  image,
  noIndex = false,
}: PageMetaProps) {
  const { pathname, search } = useLocation();
  const fullTitle = `${title} | ${site.name}`;
  const url = `${site.url}${pathname}${search}`;
  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noIndex && <meta name="robots" content="noindex" />}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      {image && <meta property="og:image" content={image} />}
    </>
  );
}
