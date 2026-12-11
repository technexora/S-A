import { MEDIA } from '../assets/media';
import { createCatalogCategories, createCatalogProducts } from './createCatalogProducts';

const entries = [
  {
    name: 'Nut, Bolt and Stud — All Categories',
    category: 'Hardware & Fasteners',
    image: MEDIA.prodHardwareElectrical,
  },
  {
    name: 'Industrial Safety Material',
    category: 'Safety Supplies',
    image: MEDIA.companyMarketing,
  },
  { name: 'Hardware', category: 'Hardware & Fasteners', image: MEDIA.prodHardwareElectrical },
  { name: 'Plastic Bin, Crate', category: 'Plastic Products', image: MEDIA.prodPlasticBins },
  { name: 'Tarpaulin', category: 'Protective Covers', image: MEDIA.companyMarketing },
  {
    name: 'Tarpaulin Fumigation Cover',
    category: 'Protective Covers',
    image: MEDIA.companyMarketing,
    gallery: [MEDIA.companyMarketing, MEDIA.prodHardwareElectrical],
    specifications: [
      { label: 'Material', value: 'Zinc Alloy, Mild Steel, Stainless Steel' },
      { label: 'Finish', value: 'Powder-Coated / Chrome / Zinc Passivated' },
      { label: 'Components', value: 'Cam Locks, Concealed Hinges, Earthing Links' },
      { label: 'Compatibility', value: 'Standard IP54 / IP65 Industrial Enclosures' },
      { label: 'Application', value: 'Control Panels & Marshalling Boxes' },
      { label: 'Supplied By', value: 'S&A Marketing (Advay Bharat Enterprises)' },
    ],
  },
  {
    id: 'mkt-06',
    slug: 'copper-lugs-terminal-blocks-and-electrical-goods',
    companySlug: 'marketing',
    companyName: 'S&A Marketing',
    associatedName: 'Advay Bharat Enterprises',
    name: 'Electrolytic Copper Lugs, Glands & Terminal Connectors',
    category: 'Electrical Goods',
    sortOrder: 6,
    featured: false,
    shortDescription:
      'High-conductivity copper cable lugs, brass cable glands, and heavy-duty terminal blocks.',
    description:
      'Engineered for secure, low-resistance electrical terminations in industrial panels, transformer connections, and power distribution lines.',
    image: MEDIA.prodHardwareElectrical,
    gallery: [MEDIA.prodHardwareElectrical, MEDIA.prodTransformer],
    specifications: [
      { label: 'Conductivity', value: '99.9% Electrolytic Tough Pitch Copper' },
      { label: 'Plating', value: 'Electro-Tin Plated for Anti-Oxidation' },
      { label: 'Cable Sizes', value: '1.5 sq.mm to 1000 sq.mm' },
      { label: 'Gland Material', value: 'Nickel-Plated Brass (Single/Double Compression)' },
      { label: 'Application', value: 'Power Distribution, Panels, Substations' },
      { label: 'Supplied By', value: 'S&A Marketing (Advay Bharat Enterprises)' },
    ],
  },
  {
    id: 'mkt-07',
    slug: 'industrial-insulators-and-switchgear-components',
    companySlug: 'marketing',
    companyName: 'S&A Marketing',
    associatedName: 'Advay Bharat Enterprises',
    name: 'DMC/SMC Insulators & Industrial Electrical Goods',
    category: 'Electrical Goods',
    sortOrder: 7,
    featured: false,
    shortDescription:
      'Flame-retardant busbar support insulators, HRC fuse bases, and industrial electrical supplies.',
    description:
      'High mechanical and dielectric strength insulating supports and distribution accessories for safe, compliant industrial electrical installations.',
    image: MEDIA.prodTransformer,
    gallery: [MEDIA.prodTransformer, MEDIA.prodHardwareElectrical],
    specifications: [
      { label: 'Insulator Material', value: 'Glass-Reinforced DMC / SMC' },
      { label: 'Dielectric Strength', value: 'Up to 15 kV/mm' },
      { label: 'Flammability', value: 'UL94 V-0 Self-Extinguishing' },
      { label: 'Thread Inserts', value: 'M6 / M8 / M10 / M12 Brass Inserts' },
      { label: 'Application', value: 'Switchboards, Busbar Chambers, Substations' },
      { label: 'Supplied By', value: 'S&A Marketing (Advay Bharat Enterprises)' },
    ],
  },
];

export const MARKETING_PRODUCTS = createCatalogProducts(
  'marketing',
  'S&A Marketing',
  entries,
);
export const MARKETING_CATEGORIES = createCatalogCategories(MARKETING_PRODUCTS);
