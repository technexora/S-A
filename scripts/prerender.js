import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outputDirectory = path.join(root, 'dist');
const staticRoutes = [
  '/',
  '/about',
  '/companies',
  '/companies/sanergy',
  '/companies/marketing',
  '/companies/third-company',
  '/products',
  '/products/sanergy',
  '/products/marketing',
  '/products/third-company',
  '/contact',
];

function escapeXml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function getRouteHead(baseHtml, helmet) {
  let html = baseHtml
    .replace(/<title\b[^>]*>[\s\S]*?<\/title>/i, '')
    .replace(/<meta\s+name=["']description["'][\s\S]*?\/>/i, '')
    .replace(/<link\s+rel=["']canonical["'][^>]*\/?>/i, '')
    .replace(/<meta\s+property=["']og:(?:url|title|description)["'][^>]*\/?>/gi, '')
    .replace(/^[ \t]+$/gm, '');

  const titleMarkup = helmet.title.toString();
  const descriptionMarkup = helmet.meta.toString();
  const title = titleMarkup.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || '';
  const description =
    descriptionMarkup.match(/name="description"\s+content="([^"]*)"/i)?.[1] || '';
  const canonical =
    helmet.link.toString().match(/rel="canonical"\s+href="([^"]*)"/i)?.[1] || '';

  const routeMeta = [
    titleMarkup,
    descriptionMarkup,
    helmet.link.toString(),
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
  ].join('\n');

  if (!canonical) {
    throw new Error(`Missing canonical URL while prerendering ${title || 'route'}.`);
  }

  html = html.replace('</head>', `${routeMeta}\n</head>`);
  return html;
}

async function main() {
  const vite = await createServer({
    configFile: path.join(root, 'vite.config.js'),
    root,
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'error',
    ssr: { noExternal: ['react-helmet-async'] },
  });

  try {
    const [{ default: App }, { HelmetProvider }, { StaticRouter }, { CartProvider }] =
      await Promise.all([
        vite.ssrLoadModule('/src/App.jsx'),
        vite.ssrLoadModule('react-helmet-async'),
        vite.ssrLoadModule('react-router-dom/server'),
        vite.ssrLoadModule('/src/context/CartContext.jsx'),
      ]);
    const [{ SANERGY_PRODUCTS }, { MARKETING_PRODUCTS }, { THIRD_COMPANY_PRODUCTS }] =
      await Promise.all([
        vite.ssrLoadModule('/src/data/sanergyProducts.js'),
        vite.ssrLoadModule('/src/data/marketingProducts.js'),
        vite.ssrLoadModule('/src/data/thirdCompanyProducts.js'),
      ]);

    const productRoutes = [
      ...SANERGY_PRODUCTS,
      ...MARKETING_PRODUCTS,
      ...THIRD_COMPANY_PRODUCTS,
    ].map((product) => `/products/${product.companySlug}/${product.slug}`);
    const routes = [...new Set([...staticRoutes, ...productRoutes])];
    const baseHtml = await readFile(path.join(outputDirectory, 'index.html'), 'utf8');

    for (const route of routes) {
      const helmetContext = {};
      const app = React.createElement(
        HelmetProvider,
        { context: helmetContext },
        React.createElement(
          StaticRouter,
          { location: route },
          React.createElement(CartProvider, null, React.createElement(App)),
        ),
      );
      const markup = renderToString(app);
      const html = getRouteHead(baseHtml, helmetContext.helmet).replace(
        '<div id="root"></div>',
        `<div id="root">${markup}</div>`,
      );
      const routeDirectory = path.join(outputDirectory, route.replace(/^\//, ''));
      const outputPath =
        route === '/'
          ? path.join(outputDirectory, 'index.html')
          : path.join(routeDirectory, 'index.html');

      await mkdir(path.dirname(outputPath), { recursive: true });
      await writeFile(outputPath, html);
    }

    const sitemap = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...routes
        .filter((route) => route !== '/cart')
        .map((route) => {
          const canonicalPath = route === '/' || route.endsWith('/') ? route : `${route}/`;
          return `  <url><loc>${escapeXml(`https://snasynergy.in${canonicalPath}`)}</loc></url>`;
        }),
      '</urlset>',
      '',
    ].join('\n');
    await writeFile(path.join(outputDirectory, 'sitemap.xml'), sitemap);

    const llmsCatalog = [
      '# S&A Synergy',
      '',
      '> S&A Synergy Group supplies fibre glass and transformer components, industrial supplies, electrical products, and home textiles.',
      '',
      '## Product catalogs',
      '',
      ...[
        ['S&A Synergy', SANERGY_PRODUCTS],
        ['S&A Marketing', MARKETING_PRODUCTS],
        ['Advay Bharat Enterprises - COZIANA COMFORT', THIRD_COMPANY_PRODUCTS],
      ].flatMap(([company, products]) => [
        `### ${company}`,
        '',
        ...products.map(
          (product) =>
            `- [${product.name}](https://snasynergy.in/products/${product.companySlug}/${product.slug}/) (${product.category}): ${product.shortDescription}`,
        ),
        '',
      ]),
      '## More information',
      '',
      '- [All product catalogs](https://snasynergy.in/products/)',
      '- [Contact](https://snasynergy.in/contact/)',
      '',
    ].join('\n');
    await writeFile(path.join(outputDirectory, 'llms.txt'), llmsCatalog);
  } finally {
    await vite.close();
  }
}

main().catch((error) => {
  console.error('Unable to prerender the website for crawlers.', error);
  process.exitCode = 1;
});
