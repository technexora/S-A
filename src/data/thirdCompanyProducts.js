import { MEDIA } from '../assets/media';

// Editable placeholder categories for S&A Third Company.
// Update these once the third division's industry and product lines are finalized.
export const THIRD_COMPANY_CATEGORIES = [
  'All',
  '[Placeholder: Category 1]',
  '[Placeholder: Category 2]',
  '[Placeholder: Category 3]',
];

// Editable placeholder product templates for S&A Third Company.
// Do not assume business categories until actual division details are supplied.
export const THIRD_COMPANY_PRODUCTS = [
  {
    id: 'third-01',
    slug: 'placeholder-product-line-01',
    companySlug: 'third-company',
    companyName: 'S&A Third Company',
    name: '[Placeholder: Product Name 01]',
    category: '[Placeholder: Category 1]',
    sortOrder: 1,
    featured: false,
    isPlaceholder: true,
    shortDescription:
      '[Placeholder: Concise product summary describing primary use case, material/grade, and target industry.]',
    description:
      '[Placeholder: Full product overview for S&A Third Company. Replace this text in src/data/thirdCompanyProducts.js with verified product specifications, applications, and supply details once finalized.]',
    image: MEDIA.companyThird,
    gallery: [MEDIA.companyThird, MEDIA.aboutEditorial],
    specifications: [
      { label: 'Specification 1', value: '[Placeholder: Material / Standard]' },
      { label: 'Specification 2', value: '[Placeholder: Dimensions / Capacity]' },
      { label: 'Specification 3', value: '[Placeholder: Performance Rating]' },
      { label: 'Packaging / Supply', value: '[Placeholder: MOQ & Delivery Format]' },
    ],
  },
  {
    id: 'third-02',
    slug: 'placeholder-product-line-02',
    companySlug: 'third-company',
    companyName: 'S&A Third Company',
    name: '[Placeholder: Product Name 02]',
    category: '[Placeholder: Category 2]',
    sortOrder: 2,
    featured: false,
    isPlaceholder: true,
    shortDescription:
      '[Placeholder: Concise product summary for Category 2 offering under S&A Third Company.]',
    description:
      '[Placeholder: Detailed description for Product 02. Ready for instant replacement in src/data/thirdCompanyProducts.js without modifying UI components.]',
    image: MEDIA.companyThird,
    gallery: [MEDIA.companyThird],
    specifications: [
      { label: 'Specification 1', value: '[Placeholder: Grade / Type]' },
      { label: 'Specification 2', value: '[Placeholder: Operating Parameters]' },
      { label: 'Specification 3', value: '[Placeholder: Finish / Configuration]' },
      { label: 'Packaging / Supply', value: '[Placeholder: Standard Dispatch Terms]' },
    ],
  },
  {
    id: 'third-03',
    slug: 'placeholder-product-line-03',
    companySlug: 'third-company',
    companyName: 'S&A Third Company',
    name: '[Placeholder: Product Name 03]',
    category: '[Placeholder: Category 3]',
    sortOrder: 3,
    featured: false,
    isPlaceholder: true,
    shortDescription:
      '[Placeholder: Concise product summary for Category 3 offering under S&A Third Company.]',
    description:
      '[Placeholder: Detailed description for Product 03. Replace all placeholder entries in src/data/thirdCompanyProducts.js when third company catalog details are provided.]',
    image: MEDIA.companyThird,
    gallery: [MEDIA.companyThird],
    specifications: [
      { label: 'Specification 1', value: '[Placeholder: Technical Parameter]' },
      { label: 'Specification 2', value: '[Placeholder: Size / Variants]' },
      { label: 'Specification 3', value: '[Placeholder: Compliance / Standard]' },
      { label: 'Packaging / Supply', value: '[Placeholder: Bulk Supply Options]' },
    ],
  },
];
