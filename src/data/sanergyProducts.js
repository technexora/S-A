import { MEDIA } from '../assets/media';
import { createCatalogCategories, createCatalogProducts } from './createCatalogProducts';

const entries = [
  { name: 'Fiber Glass Sheet - Yellow', category: 'Electrical Insulation', image: MEDIA.prodFiberGlassSheetVariant1 },
  { name: 'Fiber Glass Sheet - White', category: 'Electrical Insulation', image: MEDIA.prodFiberGlassSheetVariant2 },
  { name: 'Fiber Glass Sheet - Red', category: 'Electrical Insulation', image: MEDIA.prodFiberGlassSheetVariant3 },
  { name: 'Fiber Glass Sheet - Green', category: 'Electrical Insulation', image: MEDIA.prodFiberGlassSheetVariant4 },
  ...MEDIA.prodFiberGlassLinkBoardComponents.map((image, index) => ({
    name: `Fiber Glass Link Board & Component - Type ${String(index + 1).padStart(2, '0')}`,
    category: 'Fiber Glass Link Board & Components',
    image,
  })),
  { name: 'Fiber Glass Stud', category: 'Electrical Insulation', image: MEDIA.prodHardwareElectrical },
  { name: 'Fiber Glass Nut', category: 'Electrical Insulation', image: MEDIA.prodHardwareElectrical },
  { name: 'Fiber Glass Tube', category: 'Electrical Insulation', image: MEDIA.prodFiberGlassTubes },
  { name: 'Fiber Glass Sleeve', category: 'Electrical Insulation', image: MEDIA.prodFiberGlassTubes },
  { name: 'Bakelite Tube', category: 'Electrical Insulation', image: MEDIA.prodFiberGlassTubes },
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
    image,
  })),
  ...MEDIA.prodCopperRiserAssemblyBoardVariants.map((image, index) => ({
    name: `Copper Riser & Assembly Board - Type ${String(index + 1).padStart(2, '0')}`,
    category: 'Transformer Components',
    image,
  })),
  { name: 'Pre Compressed Board', category: 'Electrical Insulation', image: MEDIA.prodPrecompressedBoard },
  { name: 'Insulating Paper', category: 'Electrical Insulation', image: MEDIA.prodInsulatingPaper },
  { name: 'Cork Sheet', category: 'Electrical Insulation', image: MEDIA.prodInsulatingPaper },
];

export const SANERGY_PRODUCTS = createCatalogProducts('sanergy', 'S&A Synergy', entries);
export const SANERGY_CATEGORIES = createCatalogCategories(SANERGY_PRODUCTS);
