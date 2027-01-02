import { MEDIA } from '../assets/media';

export const GROUP_INFO = {
  name: 'S&A Synergy',
  tagline: 'Quality Products. Trusted Businesses. Better Future.',
  shortIntro:
    'S&A Synergy brings together three business divisions across fibre glass and transformer products, industrial supplies, and home textiles.',
  primaryWhatsapp: '918799726122',
  // Placeholder group headquarters details (replace with verified group HQ details when ready)
  headquarters: {
    email: '[Placeholder: corporate@sasanergy.com]',
    phone: '[Placeholder: +91 XXXXX XXXXX]',
    address: '[Placeholder: S&A Synergy Group Corporate Office Address]',
  },
};

export const COMPANIES = [
  {
    id: 'sanergy',
    slug: 'sanergy',
    code: 'DIV-01',
    name: 'S&A Synergy',
    shortName: 'S&A Synergy',
    associatedName: 'Transformer insulating material & Accessories division',
    industry: 'Electrical Insulation & Transformer Components',
    productRoute: '/products/sanergy',
    detailsRoute: '/companies/sanergy',
    image: MEDIA.prodTransformer,
    facility: {
      label: 'Unit II',
      title: 'Fibre & Fibre Glass Manufacturing',
      image: MEDIA.companySanergyUnitTwo,
      imageAlt: 'Aerial view of the S&A Synergy Unit II manufacturing facility',
      description:
        'Manufacturing epoxy-moulded components, fibre-glass components, and pultruded sections for transformer and switchgear applications.',
      certification: 'ISO 9001:2015 Certified',
      highlights: [
        'Quality systems aligned with national and international parameters.',
        'A well-equipped workshop with machinery for transformer and switchgear products.',
      ],
    },
    tagline: 'Fibre glass, epoxy insulation, and transformer components.',
    shortDescription:
      'Product range includes fibre glass sheets, studs, nuts and tubes, epoxy insulation products, and transformer components.',
    fullDescription:
      'S&A Synergy offers fibre glass and electrical insulation products alongside transformer components. Contact the team for product specifications, variants, and availability.',
    categories: [
      'Fibre Glass Products',
      'Electrical Insulation',
      'Transformer Components',
    ],
    highlights: [
      'Fibre glass sheets, studs, nuts, and tubes',
      'Epoxy resin insulators and bushings',
      'Transformer radiators and copper riser assembly boards',
      'Product details available on enquiry',
    ],
    contact: {
      mobile: '[Placeholder: +91 XXXXX XXXXX]',
      email: '[Placeholder: sanergy@sasanergy.com]',
      address: '[Placeholder: S&A Synergy Manufacturing & Supply Address]',
    },
    isPlaceholder: false,
  },
  {
    id: 'marketing',
    slug: 'marketing',
    code: 'DIV-02',
    name: 'S&A Marketing',
    shortName: 'S&A Marketing',
    associatedName: 'Industrial & Power Project Material',
    industry: 'Industrial Supplies, Hardware & Electrical Products',
    productRoute: '/products/marketing',
    detailsRoute: '/companies/marketing',
    image: MEDIA.homeMarketingElectrical,
    detailImage: MEDIA.companyMarketing,
    tagline: 'Industrial supplies, hardware, and reliable electrical products.',
    shortDescription:
      'Industrial supplies, hardware, safety material, plastic bins and covers, and electrical products for business buyers.',
    fullDescription:
      'S&A Marketing offers industrial hardware, safety material, plastic bins and covers, and electrical supplies. Contact the team for product specifications, variants, and availability.',
    categories: [
      'Hardware & Fasteners',
      'Safety Supplies',
      'Plastic Products & Protective Covers',
      'Electrical Supplies',
    ],
    highlights: [
      'Nuts, bolts, studs, and industrial hardware',
      'Industrial safety material and protective covers',
      'Electrical cable, wire, lugs, and cable trays',
      'Product details available on enquiry',
    ],
    contact: {
      mobile: '8799726122',
      email: 'advaybharatent@gmail.com',
      address: 'Plot No. 33/G5, Rajbagh, Sahibabad, Ghaziabad, Uttar Pradesh – 201005.',
    },
    isPlaceholder: false,
  },
  {
    id: 'third-company',
    slug: 'third-company',
    code: 'DIV-03',
    name: 'Advay Bharat Enterprises',
    shortName: 'Advay Bharat Enterprises',
    associatedName: 'COZIANA COMFORT · Home Textiles Products',
    industry: 'Home Textiles & Bedding Products',
    productRoute: '/products/third-company',
    detailsRoute: '/companies/third-company',
    image: MEDIA.homeTextiles,
    tagline: 'COZIANA COMFORT — home textiles and bedding collection.',
    shortDescription:
      'Bed sheets, pillows, pillow covers, comforters, duvets, quilts, blankets, and cushions.',
    fullDescription:
      'Advay Bharat Enterprises presents COZIANA COMFORT, a home textiles range covering bedding and soft furnishings. Contact the team for product specifications, available designs, and variants.',
    categories: [
      'Bed Sheets',
      'Pillows & Covers',
      'Comforters & Quilts',
      'Blankets',
      'Cushions',
    ],
    highlights: [
      'COZIANA COMFORT home textiles range',
      'Bedding and soft furnishing products',
      'Product details available on enquiry',
    ],
    contact: {
      mobile: '8799726122',
      email: 'advaybharatent@gmail.com',
      address: 'Plot No. 33/G5, Rajbagh, Sahibabad, Ghaziabad, Uttar Pradesh – 201005.',
    },
    isPlaceholder: false,
  },
];

export function getCompanyBySlug(slug) {
  return COMPANIES.find((company) => company.slug === slug);
}

export const CONTACT_EMAILS = [
  COMPANIES.find((company) => company.slug === 'marketing')?.contact?.email,
  'info@snasynergy.in',
  'marketing@snasynergy.in',
].filter(Boolean);
