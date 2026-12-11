export function createCatalogProducts(companySlug, companyName, entries) {
  return entries.map((entry, index) => {
    const defaultProduct = {
      id: `${companySlug}-${index + 1}`,
      slug: entry.name
        .toLowerCase()
        .replace(/&/g, ' and ')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, ''),
      companySlug,
      companyName,
      sortOrder: index + 1,
      featured: index < 3,
      shortDescription: 'Contact us for product specifications and current availability.',
      description:
        'Please contact our team for product specifications, variants, and availability.',
      gallery: [entry.image],
      specifications: [],
    };

    return {
      ...defaultProduct,
      ...entry,
      companySlug,
      companyName,
      sortOrder: entry.sortOrder ?? defaultProduct.sortOrder,
      featured: entry.featured ?? defaultProduct.featured,
      shortDescription: entry.shortDescription ?? defaultProduct.shortDescription,
      description: entry.description ?? defaultProduct.description,
      gallery: entry.gallery ?? defaultProduct.gallery,
      specifications: entry.specifications ?? defaultProduct.specifications,
    };
  });
}

export function createCatalogCategories(products) {
  return ['All', ...new Set(products.map((product) => product.category))];
}
