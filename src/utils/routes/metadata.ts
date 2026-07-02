export interface GeographicMeta {
  placename: string;
  position: string;
  region: string;
}

export interface PageMetadata {
  title: string;
  description: string;
  canonical: string;
  ogImage: string;
  ogType?: 'website' | 'article';
  locale?: 'en_IN';
  noindex?: boolean;
  geographic?: GeographicMeta;
}

export const SITE_URL = 'https://theaavro.in';
export const STUDIO_NAME = 'The Aavro';
export const PUNE_GEOGRAPHIC_META: GeographicMeta = {
  placename: 'Pune, Maharashtra',
  position: '18.5204;73.8567',
  region: 'IN-MH',
};

export function buildCanonicalUrl(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export function buildPageMetadata(
  partial: Pick<PageMetadata, 'title' | 'description'> &
    Partial<Pick<PageMetadata, 'canonical' | 'ogImage' | 'ogType' | 'noindex' | 'geographic'>>,
  path: string
): PageMetadata {
  return {
    title: partial.title,
    description: partial.description,
    canonical: partial.canonical ?? buildCanonicalUrl(path),
    ogImage: partial.ogImage ?? `${SITE_URL}/og/default.svg`,
    ogType: partial.ogType ?? 'website',
    locale: 'en_IN',
    noindex: partial.noindex ?? false,
    geographic: partial.geographic ?? PUNE_GEOGRAPHIC_META,
  };
}
