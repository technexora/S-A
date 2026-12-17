# S&A Synergy — Multi-Company Corporate Website

A modern, responsive, multi-page corporate web application built with React, Vite, Tailwind CSS, React Router DOM, Framer Motion, Swiper.js, Lucide React, and React Helmet Async.

## Divisions Represented

1. **S&A Synergy** (`/products/sanergy`, `/companies/sanergy`) — Plastic Products and Related Products (Plastic Dustbins, Household Plastic Products, Commercial & Industrial Dustbins, Plastic Storage Products, Other Plastic Products).
2. **S&A Marketing · Advay Bharat Enterprises** (`/products/marketing`, `/companies/marketing`) — Transformer Accessories, Hardware Products, Electrical Goods.
3. **S&A Third Company** (`/products/third-company`, `/companies/third-company`) — Structured with editable placeholders until final division details are provided.

## Running Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

The production build prerenders each public route and product detail page into `dist/`, and generates `sitemap.xml` and `llms.txt` from the product data. Deploy the full `dist/` directory so crawlers can read the rendered page content without running JavaScript.

## Updating Data & Placeholders

- **Companies & Group Details**: Edit `src/data/companies.js`
- **S&A Synergy Products**: Edit `src/data/sanergyProducts.js`
- **S&A Marketing Products**: Edit `src/data/marketingProducts.js`
- **S&A Third Company Products**: Edit `src/data/thirdCompanyProducts.js`

## Enquiry Form API Integration

`src/components/EnquiryForm.jsx` exports `submitEnquiryToApi(payload)`. By default (when `VITE_ENQUIRY_API_URL` is not set), the form validates inputs and operates in explicit **Frontend-Ready Mode** with direct WhatsApp and `mailto:` dispatch rather than pretending to submit to a server. Set `VITE_ENQUIRY_API_URL` in `.env` to connect a backend POST endpoint.
