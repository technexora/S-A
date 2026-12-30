import { MEDIA } from '../assets/media';
import { createCatalogCategories, createCatalogProducts } from './createCatalogProducts';

const entries = [
  { name: 'Fiber Glass Sheet', category: 'Electrical Insulation', image: MEDIA.prodFiberGlassSheet },
  ...MEDIA.prodFiberGlassLinkBoardComponents.map((image, index) => ({
    name: `Fiber Glass Link Board & Component ${String(index + 1).padStart(2, '0')}`,
    category: 'Fiber Glass Link Board & Components',
    image,
  })),
  ...MEDIA.prodEpoxyInsulatorVariants.map((image, index) => ({
    name: `Epoxy Insulator - Type ${String(index + 1).padStart(2, '0')}`,
    category: 'Electrical Insulation',
    image,
  })),
  ...MEDIA.prodEpoxyBushingVariants.map((image, index) => ({
    name: `Epoxy Bushing - Type ${String(index + 1).padStart(2, '0')}`,
    category: 'Electrical Insulation',
    image,
  })),
  { name: 'Transformer Radiator', category: 'Transformer Components', image: MEDIA.prodTransformerRadiator },
  ...MEDIA.prodFilamentCylinderTubeVariants.map((image, index) => ({
    name: `Filament Cylinder & Tube - Type ${String(index + 1).padStart(2, '0')}`,
    category: 'Electrical Insulation',
    image: index === 0 ? MEDIA.prodFiberGlassTubes : image,
  })),
  ...MEDIA.prodCopperRiserAssemblyBoardVariants.map((image, index) => ({
    name: `Copper Riser & Assembly Board - Type ${String(index + 1).padStart(2, '0')}`,
    category: 'Transformer Components',
    image,
  })),
];

export const SANERGY_PRODUCTS = createCatalogProducts('sanergy', 'S&A Synergy', entries);
export const SANERGY_CATEGORIES = createCatalogCategories(SANERGY_PRODUCTS);
