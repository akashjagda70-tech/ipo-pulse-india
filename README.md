# IPO Pulse India — starter website

A light-theme Indian IPO tracking dashboard built with Next.js. It includes IPO status filters, Mainboard/SME filter, search, GMP and estimated listing display, subscription-ready data fields, date/calendar-ready data fields, registrar links, and an API route.

## Important: automatic GMP data

There is no official NSE/BSE/SEBI feed for grey market premium (GMP). GMP is unofficial, off-exchange and speculative. This project deliberately does **not** scrape websites or invent GMP values.

To enable automatic updates, you must subscribe to or obtain permission to use a data provider that supplies IPO information and GMP, then configure its HTTPS API endpoint. The provider must return the normalized JSON format below. If the endpoint is not configured or fails, the site shows an honest empty/unavailable state rather than fake live data.

### Provider response format

`GET IPO_DATA_API_URL` should return:

```json
{
  "source": "Your licensed provider name",
  "updatedAt": "2026-12-24T10:30:00.000Z",
  "ipos": [
    {
      "id": "example-ipo-2026",
      "name": "Example Industries Limited",
      "symbol": "EXAMPLE",
      "category": "Mainboard",
      "status": "open",
      "priceMin": 100,
      "priceMax": 105,
      "lotSize": 140,
      "openDate": "2026-12-24",
      "closeDate": "2026-12-26",
      "allotmentDate": "2026-12-29",
      "listingDate": "2026-12-31",
      "gmp": 12,
      "gmpUpdatedAt": "2026-12-24T10:25:00.000Z",
      "gmpSource": "Your provider",
      "subscription": { "retail": 1.2, "nii": 2.1, "qib": 4.4, "total": 2.6 },
      "registrarUrl": "https://example.com/registrar",
      "companyWebsite": "https://example.com",
      "description": "Company description"
    }
  ]
}
```

Only populate `gmp` when the provider actually supplies it. The `gmpSource` and `gmpUpdatedAt` fields should identify provenance and freshness. Values above are a schema example, not actual market data.

## Run locally

Requirements: Node.js 20.9+ and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Free deployment with Vercel

1. Create a GitHub account and a new repository named `ipo-pulse-india`.
2. Upload this project folder to that repository (or use GitHub Desktop).
3. Create a free account at https://vercel.com and choose **Add New → Project**.
4. Import the `ipo-pulse-india` GitHub repository. Vercel detects Next.js automatically.
5. In Vercel → Project → Settings → Environment Variables, add:
   - `IPO_DATA_API_URL` — your provider's HTTPS endpoint
   - `IPO_DATA_API_TOKEN` — provider token, if required
   - `ADMIN_REFRESH_SECRET` — a long random secret (optional)
6. Deploy. Vercel provides a free `*.vercel.app` URL. A custom domain is optional and costs extra.
7. After changing environment variables, redeploy.

The website can be deployed for free, subject to Vercel's current plan limits and terms. A third-party data provider may charge separately.

## API

- `GET /api/ipos` — returns the normalized feed. Revalidated/cached for 5 minutes.
- `POST /api/admin/refresh` — optional protected cache refresh endpoint. Send `Authorization: Bearer YOUR_ADMIN_REFRESH_SECRET`.

## Current limitations / next development steps

- The dashboard UI and feed integration are implemented.
- The dashboard currently has no live IPO/GMP values until you connect a permitted provider.
- A true admin CRUD panel, user watchlists/login, allotment lookup integration and subscription chart components are not included in this starter yet.
- Add provider-specific field mapping in `lib/data.ts` if your chosen provider's response differs from the normalized format.
- Do not publish or redistribute provider data unless the provider's licence permits it.

## Disclaimer

This site is for informational and educational purposes only. GMP is unofficial, speculative and not a reliable predictor of listing price. Nothing on this site is investment advice or a recommendation to apply for an IPO.
