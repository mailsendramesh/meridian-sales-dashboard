# Meridian Commerce — Sales Dashboard

Responsive React dashboard for Meridian Commerce sales metrics and transaction logs, built with React functional components and Vite. The supplied static fixtures are used by the production deployment.

## Project links

- Live HTTPS deployment: https://meridian-sales-dashboard.vercel.app/
- Public source repository: https://github.com/mailsendramesh/meridian-sales-dashboard

## Features

- Four dashboard metrics: Net Sales, Total Orders, Paid Orders and Average Paid Order.
- Transaction table with ID, date, product, quantity, unit price, total and status.
- Case-insensitive search by transaction ID or product.
- Status filter: All, Paid, Pending and Refunded.
- Combined search and status filtering.
- Ascending/descending numeric total and chronological date sorting.
- Reset control.
- Client-side pagination (10, 20 or 50 rows per page), Previous/Next controls and record/page indicators.
- Loading, fetch-error/retry, empty-data and no-match states.
- Responsive sidebar/navigation and INR/date formatting.

## Requirements

- Node.js 22 (as specified in the supplied project brief)
- npm

## Install and run locally

```bash
git clone https://github.com/mailsendram esh/meridian-sales-dashboard.git
cd meridian-sales-dashboard
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

## Production build and preview

```bash
npm run build
npm run preview
```

Vite writes the production build to `dist/`.

## Component structure and props

The components are currently defined in `src/App.jsx`:

| Component | Props | Responsibility |
|---|---|---|
| `App` (default export) | None | Fetches summary and transactions; owns data, loading/error, search, status, sort, navigation and pagination state; composes the dashboard. |
| `SummaryCard` | `title`, `value`, `subtitle`, `icon`, `color` | Renders a single KPI/summary card. |
| `Sidebar` | `open`, `onClose` | Renders the responsive navigation drawer and account footer. |
| `SortButton` | `label`, `field`, `sort`, `onSort` | Displays the sort direction and invokes the selected sort. |
| `TransactionTable` | `transactions`, `sort`, `onSort` | Renders transaction rows, sortable Date/Total headers and the no-match state. |

### App state

- `summary`: summary metric response object.
- `transactions`: complete transaction array returned by the API.
- `loading`, `error`: request lifecycle and error display.
- `search`, `status`: active text and status filters.
- `sort`: selected field and ascending/descending direction.
- `menuOpen`: responsive sidebar visibility.
- `currentPage`, `pageSize`: pagination state. Page size options are 10, 20 and 50.

Filtering and sorting are applied before pagination. Search, status and sort changes reset the current page to 1.

The entry point is `src/main.jsx`; the endpoint constants are in `src/api.js`. Current styling is in `src/App.css`.

## API integration

The frontend performs two static GET requests:

- `GET {API_BASE}/summary.json`
- `GET {API_BASE}/transactions.json`

`src/api.js` sets `API_BASE` from `import.meta.env.VITE_API_BASE`, or falls back to `import.meta.env.BASE_URL + "api"`. The checked-in `.env.example` sets `VITE_API_BASE=/api`.

### Default API response and production profile

The production/default profile is served from:

- `public/api/summary.json`
- `public/api/transactions.json`

The summary fixture contains:

```json
{
  "currency": "INR",
  "revenue": 46337,
  "orders": 36,
  "paidOrders": 28,
  "averageOrderValue": 1654.89
}
```

The transaction fixture contains 36 rows. The verified fixture status totals are 28 Paid, 4 Pending and 4 Refunded. Currency amounts are rupees (not paise); dates are ISO `YYYY-MM-DD`. The transaction `total` is quantity multiplied by unitPrice. Net sales include Paid transactions only; average paid order is net sales divided by paidOrders, rounded to two decimals. Summary cards remain global while table filters are used.

Each transaction record contains `id`, `date`, `product`, `quantity`, `unitPrice`, `total` and `status`.

### Fixture profiles

- **Default:** `/api` — 36 transactions and the four supplied summary metrics. This is the profile that must be used in production.
- **Empty:** `/api/empty` — `public/api/empty/summary.json` returns zero metrics and `public/api/empty/transactions.json` returns an empty array.
- **Error:** `/api/error` — `public/api/error/README.txt` explains that both response files are intentionally absent to exercise request failure, invalid/HTML response handling and retry UI.

To test an alternate profile locally:

1. Copy `.env.example` to `.env.local`.
2. Set `VITE_API_BASE=/api/empty` or `VITE_API_BASE=/api/error`.
3. Restart the Vite development server.

For production, do not set an alternate profile; use the default `/api` data.

## Repository structure

```text
meridian-sales-dashboard/
├── public/
│   └── api/
│       ├── summary.json
│       ├── transactions.json
│       ├── empty/
│       │   ├── summary.json
│       │   └── transactions.json
│       └── error/
│           └── README.txt
├── src/
│   ├── api.js
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## QA, evidence and limitations

The supplied acceptance checklist is `INPUT_FILES/TEST_CASES.csv` (T01–T14). The repository-level completed record is `TEST_CASES.csv`. That CSV distinguishes screenshot/build evidence from developer-reported outcomes and records missing browser/version evidence rather than inventing it.

Known deviations/limitations:
- The brief requested CSS Modules or Styled Components. The current implementation imports a regular stylesheet (`src/App.css`); this is a documented implementation deviation.
- The supplied implementation uses static JSON fixtures, not a live database or transactional backend.
- The package scripts are `dev`, `build` and `preview`; no automated test command is defined in `package.json`.
- Browser versions and Firefox/Safari results must be reported only when actually measured. See `TEST_CASES.csv`.
- Do not claim WCAG 2.2 AA certification; the design brief specifies contrast and keyboard-accessibility targets, not a certification.

## Security and handover

- The repository includes full source, package configuration and all default/empty/error fixtures.
- `.gitignore` excludes `node_modules/`, `dist/` and `.env.local`.
- Do not commit secrets or `.env.local`.
- The public repository link and live deployment should also be checked from a signed-out/private browser session before reviewer handover.

## Maintainer

Ramesh Kumar
