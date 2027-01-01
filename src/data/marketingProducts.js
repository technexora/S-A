import { MEDIA } from '../assets/media';
import { createCatalogCategories, createCatalogProducts } from './createCatalogProducts';

const entries = [
  {
    name: 'Nut, Bolt and Stud',
    category: 'Hardware & Fasteners',
    image: MEDIA.prodNutBoltAndStud,
  },
  {
    name: 'Industrial Safety Material',
    category: 'Safety Supplies',
    image: MEDIA.prodIndustrialSafetyMaterial,
  },
  { name: 'Hardware', category: 'Hardware & Fasteners', image: MEDIA.prodHardwareElectrical },
  {
    name: 'Plastic pallet, Bin and Crate',
    slug: 'plastic-bin-crate',
    category: 'Plastic Products',
    image: MEDIA.prodPlasticBins,
  },
  { name: 'Tarpaulin', category: 'Protective Covers', image: MEDIA.prodTarpaulin },
  {
    name: 'Tarpaulin Fumigation Cover',
    category: 'Protective Covers',
    image: MEDIA.prodTarpaulinFumigationCover,
  },
  { name: 'Soldering Stick', category: 'Electrical Supplies', image: MEDIA.prodSolderingStick },
  { name: 'Electrical Cable, Wire', category: 'Electrical Supplies', image: MEDIA.prodElectricalCableAndWire },
  { name: 'Thimble & Lugs', category: 'Electrical Supplies', image: MEDIA.prodThimbleAndLugs },
  { name: 'Cable Tray', category: 'Electrical Supplies', image: MEDIA.prodCableTray },
  { name: 'Tape', slug: 'tapes', category: 'Electrical Supplies', image: MEDIA.prodTapes },
  {
    name: 'Copper Sheet & Flat',
    category: 'Electrical Supplies',
    image: MEDIA.prodCopperSheet,
    gallery: [MEDIA.prodCopperSheet, MEDIA.prodCopperFlat],
  },
];

export const MARKETING_PRODUCTS = createCatalogProducts(
  'marketing',
  'S&A Marketing',
  entries,
);
export const MARKETING_CATEGORIES = createCatalogCategories(MARKETING_PRODUCTS);
