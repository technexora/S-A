import { MEDIA } from '../assets/media';
import { createCatalogCategories, createCatalogProducts } from './createCatalogProducts';

const entries = [
  {
    name: 'Nut, Bolt and Stud',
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
  },
  { name: 'Soldering Stick', category: 'Electrical Supplies', image: MEDIA.prodHardwareElectrical },
  { name: 'Electrical Cable, Wire', category: 'Electrical Supplies', image: MEDIA.prodHardwareElectrical },
  { name: 'Thimble & Lugs', category: 'Electrical Supplies', image: MEDIA.prodHardwareElectrical },
  { name: 'Cable Tray', category: 'Electrical Supplies', image: MEDIA.prodHardwareElectrical },
  { name: 'Cotton Tape', category: 'Electrical Supplies', image: MEDIA.prodHardwareElectrical },
];

export const MARKETING_PRODUCTS = createCatalogProducts(
  'marketing',
  'S&A Marketing',
  entries,
);
export const MARKETING_CATEGORIES = createCatalogCategories(MARKETING_PRODUCTS);
