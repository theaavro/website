export interface PuneSectorFaq {
  question: string;
  answer: string;
}

export interface PuneSector {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  overline: string;
  headline: string;
  intro: string;
  body: string[];
  position: string;
  faq: PuneSectorFaq[];
}

export const PUNE_SECTORS: PuneSector[] = [
  {
    slug: 'koregaon-park',
    name: 'Koregaon Park',
    metaTitle: 'Interior Designer in Koregaon Park, Pune | The Aavro',
    metaDescription:
      'The Aavro designs bespoke homes, apartments, and custom woodwork for Koregaon Park residences in Pune.',
    overline: 'Private residences · Koregaon Park, Pune',
    headline: 'Interior design for Koregaon Park homes in Pune.',
    intro:
      'The Aavro works on private residences in Koregaon Park, shaping apartments and homes through spatial planning, custom woodwork, and materials chosen for the way the home is lived in.',
    body: [
      'Koregaon Park projects often call for a balance between older proportions and contemporary living. We begin with how the home is used, how light moves through it, and what should be built in rather than added later.',
      'Our work can include interior design, custom cabinetry, wardrobes, kitchens, panelling, counters, and furniture built for the room it will live in. Where steel, stone, glass, or ready-made pieces are the better decision, we specify them clearly and source them openly.',
    ],
    position: '18.5362;73.8958',
    faq: [
      {
        question: 'Do you work on apartments and private residences in Koregaon Park?',
        answer:
          'Yes. We take on interior design commissions for private residences in Koregaon Park, including apartments, family homes, and projects that need custom woodwork built to suit the space.',
      },
      {
        question: 'Can you design and build custom woodwork for a Koregaon Park home?',
        answer:
          'Yes. Custom cabinetry, wardrobes, vanities, counters, doors, and other woodwork can be designed with the interior and built for the way the home is used.',
      },
    ],
  },
  {
    slug: 'kalyani-nagar',
    name: 'Kalyani Nagar',
    metaTitle: 'Interior Designer in Kalyani Nagar, Pune | The Aavro',
    metaDescription:
      'Bespoke interior design, apartment planning, and custom woodwork for Kalyani Nagar homes in Pune.',
    overline: 'Private residences · Kalyani Nagar, Pune',
    headline: 'Interior design for Kalyani Nagar residences in Pune.',
    intro:
      'For Kalyani Nagar homes, The Aavro brings together interior design, material clarity, and on-site custom woodwork to create spaces that feel settled rather than assembled.',
    body: [
      'Many Kalyani Nagar projects ask for careful planning around glazing, apartment layouts, storage, and day-to-day movement. We work from proportion and use before deciding what should be built, sourced, or left quiet.',
      'The result is a home where cabinetry, furniture, finishes, and circulation belong to one design language instead of a series of disconnected purchases.',
    ],
    position: '18.5492;73.9036',
    faq: [
      {
        question: 'Do you take on apartment interior design projects in Kalyani Nagar?',
        answer:
          'Yes. We work on apartments and private residences in Kalyani Nagar, with layouts, built-ins, material studies, and custom woodwork shaped around the home and its occupants.',
      },
      {
        question: 'Do you only design, or can you also deliver custom woodwork?',
        answer:
          'We stay with the project through design and custom woodwork, coordinating other makers only where steel, glass, stone, or selected ready-made pieces genuinely serve the project better.',
      },
    ],
  },
  {
    slug: 'baner',
    name: 'Baner',
    metaTitle: 'Interior Designer in Baner, Pune | The Aavro',
    metaDescription:
      'Interior design, custom furniture, and built-in woodwork for Baner apartments and homes in Pune.',
    overline: 'Private residences · Baner, Pune',
    headline: 'Interior design for Baner apartments and homes in Pune.',
    intro:
      'The Aavro designs homes in Baner with close attention to light, storage, circulation, and custom woodwork that belongs to the architecture of the space.',
    body: [
      'Baner residences often need interiors that feel composed without becoming overdesigned. We resolve the practical questions first, from wardrobe capacity and kitchen use to dining, study, and guest arrangements.',
      'From there we develop a restrained material palette and custom woodwork sized precisely for the room, whether the project is a family apartment, a premium tower residence, or a home being prepared for long-term living.',
    ],
    position: '18.5590;73.7868',
    faq: [
      {
        question: 'Do you work on family apartments in Baner?',
        answer:
          'Yes. We work on Baner apartments and homes where planning, storage, built-ins, and materials need to support everyday life rather than just visual impact.',
      },
      {
        question: 'What kind of custom work can you design for a Baner home?',
        answer:
          'We can design cabinetry, wardrobes, libraries, vanities, tables, seating, wall panelling, and other woodwork tailored to the proportions and routines of the home.',
      },
    ],
  },
  {
    slug: 'kharadi',
    name: 'Kharadi',
    metaTitle: 'Interior Designer in Kharadi, Pune | The Aavro',
    metaDescription:
      'The Aavro offers interior design and custom woodwork for Kharadi homes, villas, and premium apartments in Pune.',
    overline: 'Private residences · Kharadi, Pune',
    headline: 'Interior design for Kharadi homes and villas in Pune.',
    intro:
      'In Kharadi, The Aavro works on premium apartments, private residences, and villas where space planning, material warmth, and custom-built storage need to come together from the start.',
    body: [
      'Kharadi homes often demand a calmer interior language than the architecture initially suggests. We use proportion, circulation, and built-in elements to make the home feel quieter, more practical, and more finished.',
      'Our work includes interior design, custom furniture, kitchens, wardrobes, counters, and woodwork designed with the broader home rather than treated as separate purchases.',
    ],
    position: '18.5512;73.9530',
    faq: [
      {
        question: 'Do you design interiors for villas and larger homes in Kharadi?',
        answer:
          'Yes. We take on Kharadi projects ranging from premium apartments to larger private residences and villas, depending on the scope and fit.',
      },
      {
        question: 'Can you help with custom furniture as part of a Kharadi project?',
        answer:
          'Yes. Furniture and woodwork are designed as part of the larger interior so that storage, use, and material choices work together across the home.',
      },
    ],
  },
];

export function getPuneSector(slug: string): PuneSector | undefined {
  return PUNE_SECTORS.find((sector) => sector.slug === slug);
}
