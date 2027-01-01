// Centralized media registry served from public/images/
export const MEDIA = {
  prodPermaWood: '/images/perma-wood.png',
  heroIndustrial: '/images/hero-industrial.jpg',
  companySanergy: '/images/company-sanergy.jpg',
  companySanergyUnitTwo: '/images/sanergy-unit-ii-facility.jpg',
  companyMarketing: '/images/company-marketing.jpg',
  companyThird: '/images/company-third.jpg',
  aboutEditorial: '/images/about-editorial.jpg',
  prodTarpaulin: '/images/tarpaulin.jpeg',
  prodTarpaulinFumigationCover: '/images/tarpaulin-fumigation-cover.jpeg',
  prodCableTray: '/images/cable-tray.jpeg',
  prodTapes: '/images/tapes.png',
  prodCopperSheet: '/images/copper-sheet.png',
  prodCopperFlat: '/images/copper-flat.png',
  prodNutBoltAndStud: '/images/nut-bolt-and-stud.jpeg',
  prodSolderingStick: '/images/soldering-stick.jpeg?v=hd1',
  prodElectricalCableAndWire: '/images/electrical-cable-and-wire.jpeg',
  prodThimbleAndLugs: '/images/thimble-and-lugs.webp',
  prodIndustrialSafetyMaterial: '/images/industrial-safety-material.jpeg',
  prodPlasticBins: '/images/plastic-pallet-bin-crate.jpg',
  prodPlasticStorage: '/images/prod-plastic-storage.jpg',
  prodFiberGlassSheet: '/images/fiber-glass-sheet.jpeg',
  prodFiberGlassSleeve: '/images/fiber-glass-sleeve.jpeg',
  prodPreCompressedBoard: '/images/pre-compressed-board.jpeg',
  prodPreCompressedBoardFan: '/images/pre-compressed-board-fan.jpg',
  prodPreCompressedBoardStack: '/images/pre-compressed-board-stack.jpg',
  prodFiberGlassSheetVariant1: '/images/fiberglass-sheet-yellow-only.jpg',
  prodFiberGlassSheetVariant2: '/images/fiberglass-sheet-variant-2.jpg',
  prodFiberGlassSheetVariant3: '/images/fiberglass-sheet-variant-3.jpg',
  prodFiberGlassSheetVariant4: '/images/fiberglass-sheet-variant-4.jpg',
  prodFiberGlassLinkBoardComponents: Array.from(
    { length: 16 },
    (_, index) =>
      `/images/fiber-glass-link-board-component-${String(index + 1).padStart(2, '0')}.jpg`
  ),
  prodEpoxyBushing: '/images/epoxy-bushing-4k.svg',
  prodEpoxyBushingVariants: Array.from(
    { length: 16 },
    (_, index) => `/images/epoxy-bushing-variant-${String(index + 1).padStart(2, '0')}.jpg`
  ),
  prodEpoxyInsulatorVariants: Array.from(
    { length: 8 },
    (_, index) => `/images/epoxy-insulator-variant-${String(index + 1).padStart(2, '0')}.jpg`
  ),
  prodFilamentCylinderTubeVariants: Array.from(
    { length: 12 },
    (_, index) => `/images/filament-cylinder-tube-variant-${String(index + 1).padStart(2, '0')}.jpg`
  ),
  prodCopperRiserAssemblyBoardVariants: Array.from(
    { length: 12 },
    (_, index) =>
      `/images/copper-riser-assembly-board-variant-${String(index + 1).padStart(2, '0')}.jpg`
  ),
  prodFiberGlassTubes: '/images/fiberglass-tubes.jpg',
  prodTransformerRadiator: '/images/Transformer Radiators.jpg',
  prodCopperRiserBoard: '/images/copper-riser-board-4k.svg',
  prodPrecompressedBoard: '/images/precompressed-board-4k.svg',
  prodInsulatingPaper: '/images/insulating-paper.jpeg',
  prodInsulatingPaperRoll: '/images/insulating-paper-roll.jpg',
  prodInsulatingPaperSheets: '/images/insulating-paper-sheets.jpg',
  prodCorkSheet: '/images/cork-sheet.jpeg',
  prodTransformer: '/images/prod-transformer.jpg',
  prodHardwareElectrical: '/images/prod-hardware-electrical.jpg',
  heroSanergyElectrical: '/images/hero-sanergy-transformer.jpg?v=hd1',
  homeTextiles: '/images/home-textiles.jpeg?v=hd1',
  homeTextilePillows: '/images/home-textiles-pillows.svg',
  homeTextileQuilt: '/images/home-textiles-quilt.svg',
  homeTextileBlanket: '/images/home-textiles-blanket.svg',
  homeTextileCushions: '/images/home-textiles-cushions.svg',
  clienteleLogos: '/images/clientele-logos.png',
};
