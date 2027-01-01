import { MEDIA } from '../assets/media';
import { createCatalogCategories, createCatalogProducts } from './createCatalogProducts';

const entries = [
  { name: 'Fiber Glass Sheet', category: 'Electrical Insulation', image: MEDIA.prodFiberGlassSheet },
  {
    name: 'Fiber Glass Link & Components',
    category: 'Fiber Glass Link & Components',
    image: MEDIA.prodFiberGlassLinkBoardComponents[0],
    gallery: MEDIA.prodFiberGlassLinkBoardComponents,
  },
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
  { name: 'Fiber Glass Sleeve', category: 'Electrical Insulation', image: MEDIA.prodFiberGlassSleeve },
  {
    name: 'Pre Compressed Board (Press Board)',
    slug: 'pre-compressed-board',
    category: 'Electrical Insulation',
    image: MEDIA.prodPreCompressedBoard,
    gallery: [
      MEDIA.prodPreCompressedBoard,
      MEDIA.prodPreCompressedBoardFan,
      MEDIA.prodPreCompressedBoardStack,
    ],
  },
  {
    name: 'Insulating Paper',
    category: 'Electrical Insulation',
    image: MEDIA.prodInsulatingPaper,
    gallery: [MEDIA.prodInsulatingPaper, MEDIA.prodInsulatingPaperRoll, MEDIA.prodInsulatingPaperSheets],
  },
  { name: 'Cork Sheet', category: 'Electrical Insulation', image: MEDIA.prodCorkSheet },
  { name: 'Perma Wood', category: 'Electrical Insulation', image: MEDIA.prodPermaWood },
];

// Keep IDs 3–17 reserved for the former listings so saved carts stay valid.
export const SANERGY_PRODUCTS = createCatalogProducts('sanergy', 'S&A Synergy', entries)
  .map((product, index) => index < 2 ? product : { ...product, id: `sanergy-${index + 16}` });
export const SANERGY_CATEGORIES = createCatalogCategories(SANERGY_PRODUCTS);
