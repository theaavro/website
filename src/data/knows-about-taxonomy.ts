export const KNOWS_ABOUT = {
  materials: [
    'Calacatta Marble',
    'Statuario Marble',
    'Fluted Oak Panels',
    'Teak Woodwork',
    'Lime Plaster Finishes',
    'Hand-Trowelled Microcement',
    'Brushed Bronze Hardware',
    'Nero Marquina Marble',
  ],
  disciplines: [
    'Interior Architecture',
    'Custom Millwork',
    'Biophilic Layouts',
    'Spatial Planning',
    'Concealed Smart-Home Integration',
    'Acoustic Privacy Planning',
    'Art Collection Integration',
    'Heritage-Contemporary Fusion',
  ],
  audiences: [
    'Homeowners',
    'Luxury Residential Clients',
    'Art Collectors',
    'Private Residential Projects',
  ],
} as const;

export type KnowsAboutTag =
  | (typeof KNOWS_ABOUT.materials)[number]
  | (typeof KNOWS_ABOUT.disciplines)[number];
