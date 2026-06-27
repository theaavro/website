import { KNOWS_ABOUT } from '../../data/knows-about-taxonomy';
import { SITE_URL } from '../routes/metadata';

const STUDIO = {
  name: 'The Aavro',
  legalName: 'The Aavro Studio Pvt. Ltd.',
  telephone: '+91-20-XXXX-XXXX',
  email: 'enquiries@theaavro.com',
  addressCountry: 'IN',
} as const;

type JsonLd = Record<string, unknown>;

export interface SchemaGraphOptions {
  pageUrl: string;
  pageName: string;
  pageDescription: string;
  pageType?: 'WebPage' | 'CollectionPage' | 'FAQPage';
  breadcrumbs?: { name: string; url: string }[];
  knowsAbout?: string[];
  faq?: { question: string; answer: string }[];
  product?: {
    name: string;
    description: string;
    image: string;
    material: string[];
    sku?: string;
  };
  creativeWork?: {
    name: string;
    description: string;
    image: string[];
    dateCreated: string;
    location: string;
  };
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function orgNode(): JsonLd {
  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: STUDIO.name,
    legalName: STUDIO.legalName,
    url: SITE_URL,
    logo: `${SITE_URL}/og/logo.png`,
    sameAs: [
      'https://www.instagram.com/theaavro',
      'https://www.linkedin.com/company/the-aavro',
    ],
  };
}

function localBusinessNode(extraKnowsAbout: string[] = []): JsonLd {
  const knowsAbout = [
    ...KNOWS_ABOUT.disciplines,
    ...KNOWS_ABOUT.materials.slice(0, 6),
    ...extraKnowsAbout,
  ];

  return {
    '@type': ['LocalBusiness', 'InteriorDesigner'],
    '@id': `${SITE_URL}/#local-business`,
    name: STUDIO.name,
    description:
      "Bespoke interior architecture, custom millwork, and furniture from The Aavro — residential projects by appointment.",
    url: SITE_URL,
    telephone: STUDIO.telephone,
    email: STUDIO.email,
    priceRange: '₹₹₹₹',
    image: `${SITE_URL}/og/default.svg`,
    knowsAbout,
    address: {
      '@type': 'PostalAddress',
      addressCountry: STUDIO.addressCountry,
    },
    areaServed: { '@type': 'Country', name: 'IN' },
    parentOrganization: { '@id': `${SITE_URL}/#organization` },
  };
}

function interiorDesignServiceNode(): JsonLd {
  return {
    '@type': 'Service',
    '@id': `${SITE_URL}/#service-interior-architecture`,
    name: 'Bespoke Interior Architecture',
    description:
      'End-to-end interior architecture for private residences — spatial planning, custom millwork, material specification, and integrated design.',
    provider: { '@id': `${SITE_URL}/#local-business` },
    areaServed: {
      '@type': 'Place',
      name: 'Private residences',
    },
    serviceType: 'Interior Architecture',
    category: 'InteriorDesign',
  };
}

function webPageNode(opts: SchemaGraphOptions): JsonLd {
  return {
    '@type': opts.pageType ?? 'WebPage',
    '@id': `${opts.pageUrl}#webpage`,
    url: opts.pageUrl,
    name: opts.pageName,
    description: opts.pageDescription,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#local-business` },
    breadcrumb: { '@id': `${opts.pageUrl}#breadcrumb` },
  };
}

function breadcrumbNode(opts: SchemaGraphOptions): JsonLd | null {
  if (!opts.breadcrumbs?.length) return null;
  return {
    '@type': 'BreadcrumbList',
    '@id': `${opts.pageUrl}#breadcrumb`,
    itemListElement: opts.breadcrumbs.map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.name,
      item: crumb.url,
    })),
  };
}

function productNode(product: NonNullable<SchemaGraphOptions['product']>): JsonLd {
  return {
    '@type': 'Product',
    '@id': `${SITE_URL}/bespoke-craftsmanship/${product.sku ?? slugify(product.name)}#product`,
    name: product.name,
    description: product.description,
    image: product.image,
    brand: { '@type': 'Brand', name: STUDIO.name },
    manufacturer: { '@id': `${SITE_URL}/#local-business` },
    material: product.material.join(', '),
    category: 'Bespoke Furniture',
    offers: {
      '@type': 'Offer',
      availability: 'https://schema.org/MadeToOrder',
      priceCurrency: 'INR',
      price: '0',
      priceSpecification: {
        '@type': 'PriceSpecification',
        priceCurrency: 'INR',
        description: 'Price on private enquiry',
      },
      seller: { '@id': `${SITE_URL}/#local-business` },
    },
  };
}

function creativeWorkNode(work: NonNullable<SchemaGraphOptions['creativeWork']>): JsonLd {
  return {
    '@type': ['CreativeWork', 'InteriorDesign'],
    '@id': `${SITE_URL}/curated-spaces/${slugify(work.name)}#creativework`,
    name: work.name,
    description: work.description,
    image: work.image,
    creator: { '@id': `${SITE_URL}/#local-business` },
    dateCreated: work.dateCreated,
    locationCreated: {
      '@type': 'Place',
      name: work.location,
    },
  };
}

function faqNode(faq: NonNullable<SchemaGraphOptions['faq']>, pageUrl: string): JsonLd {
  return {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

export function buildSchemaGraph(opts: SchemaGraphOptions): {
  '@context': string;
  '@graph': JsonLd[];
} {
  const graph: JsonLd[] = [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: STUDIO.name,
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    orgNode(),
    localBusinessNode(opts.knowsAbout ?? []),
    interiorDesignServiceNode(),
    webPageNode(opts),
  ];

  const breadcrumb = breadcrumbNode(opts);
  if (breadcrumb) graph.push(breadcrumb);
  if (opts.product) graph.push(productNode(opts.product));
  if (opts.creativeWork) graph.push(creativeWorkNode(opts.creativeWork));
  if (opts.faq?.length) graph.push(faqNode(opts.faq, opts.pageUrl));

  return { '@context': 'https://schema.org', '@graph': graph };
}

export function buildHomeSchema(description: string): ReturnType<typeof buildSchemaGraph> {
  return buildSchemaGraph({
    pageUrl: `${SITE_URL}/`,
    pageName: `${STUDIO.name} — Interior Architecture & Bespoke Craftsmanship`,
    pageDescription: description,
    breadcrumbs: [
      { name: 'Home', url: `${SITE_URL}/` },
    ],
  });
}
