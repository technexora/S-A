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
  {
    name: 'Epoxy Insulator',
    category: 'Electrical Insulation',
    image: MEDIA.prodEpoxyInsulatorVariants[0],
    gallery: MEDIA.prodEpoxyInsulatorVariants,
  },
  {
    name: 'Epoxy Bushing',
    category: 'Electrical Insulation',
    image: MEDIA.prodEpoxyBushingVariants[0],
    gallery: MEDIA.prodEpoxyBushingVariants,
  },
  { name: 'Transformer Radiator', category: 'Transformer Components', image: MEDIA.prodTransformerRadiator },
  {
    name: 'Filament Cylinder and Tube',
    category: 'Electrical Insulation',
    image: MEDIA.prodFilamentCylinderTubeVariants[0],
    gallery: MEDIA.prodFilamentCylinderTubeVariants,
  },
  {
    name: 'Copper Riser & Assembly Board',
    category: 'Transformer Components',
    image: MEDIA.prodCopperRiserAssemblyBoardVariants[0],
    gallery: MEDIA.prodCopperRiserAssemblyBoardVariants,
  },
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
  { name: 'Fiber Glass Tube', category: 'Electrical Insulation', image: MEDIA.prodFiberGlassTubes },
];

// Keep IDs 3–17 reserved for the former listings so saved carts stay valid.
export const SANERGY_PRODUCTS = createCatalogProducts('sanergy', 'S&A Synergy', entries)
  .map((product, index) => index < 2 ? product : { ...product, id: `sanergy-${index + 16}` });
export const SANERGY_CATEGORIES = createCatalogCategories(SANERGY_PRODUCTS);
