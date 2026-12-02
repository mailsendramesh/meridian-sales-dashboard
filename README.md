# Meridian Commerce — Sales Dashboard

Responsive React 18 + Vite dashboard for reviewing Meridian Commerce sales metrics and 36 fixture transactions.

## Links

- Production: https://meridian-sales-dashboard.vercel.app/
- Source repository: https://github.com/mailsendramesh/meridian-sales-dashboard

## Features

- Four summary metrics: Net Sales, Total Orders, Paid Orders and Average Paid Order.
- Transaction table with ID, date, product, quantity, unit price, total and status.
- Search by transaction ID or product.
- Status filtering: All, Paid, Pending and Refunded.
- Sorting by date and total.
- Client-side pagination with 10, 20 or 50 rows per page, Previous/Next controls and record/page indicators.
- Reset filters, loading state, error/retry state and empty-results state.
- Responsive sidebar/navigation and INR/date formatting.

## Requirements

- Node.js (current LTS recommended)
- npm

## Install and run

```bash
git clone https://github.com/mailsendramesh/meridian-sales-dashboard.git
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

The production build is written to `dist/`.

## Component structure and props

The current application components are defined inside `src/App.jsx`:

| Component | Props | Responsibility |
|---|---|---|
| `App` (default export) | None | Fetches summary and transactions; owns loading/error state, search, status, sort, menu and pagination state; renders the dashboard. |
| `SummaryCard` | `title`, `value`, `subtitle`, `icon`, `color` | Displays one KPI card. |
| `Sidebar` | `open`, `onClose` | Responsive navigation drawer and account footer. |
| `SortButton` | `label`, `field`, `sort`, `onSort` | Toggles ascending/descending sort for a column. |
| `TransactionTable` | `transactions`, `sort`, `onSort` | Renders transaction rows, sortable Date/Total headings and the empty-results state. |

Global styles and responsive layout rules are in `src/App.css`. The React entry point is `src/main.jsx`.

## API integration

Endpoint paths are defined in `src/api.js`:

- `GET {API_BASE}/summary.json`
- `GET {API_BASE}/transactions.json`

The current default is `VITE_API_BASE` when set, otherwise Vite's `BASE_URL` followed by `api`. The checked-in `.env.example` sets `VITE_API_BASE=/api`.

The default deployed/local fixture files are:

- `public/api/summary.json`
- `public/api/transactions.json`

Expected summary object:

```json
{
  "currency": "INR",
  "revenue": 46337,
  "orders": 36,
  "paidOrders": 28,
  "averageOrderValue": 1654.89
}
```

Expected transaction response: an object with a `transactions` array. Each row has `id`, `date` (ISO date), `product`, `quantity`, `unitPrice`, `total` and `status`. Status values used by this UI are `Paid`, `Pending` and `Refunded`.

## Fixture profiles

The repository includes these profiles:

- **Default (production):** `public/api/summary.json` and `public/api/transactions.json`; 36 transaction rows. Fixture status totals: 28 Paid, 4 Pending and 4 Refunded. Summary fixture values: revenue INR 46,337; 36 orders; 28 paid orders; average paid order INR 1,654.89.
- **Empty:** `public/api/empty/summary.json` and `public/api/empty/transactions.json`; zero summary counts/value and an empty transactions array. Can be selected for a local test by setting `VITE_API_BASE=/api/empty`.
- **Error:** `public/api/error/README.txt` documents this intentionally incomplete profile. It contains no summary or transactions JSON, so requests should exercise the fetch error/retry path. Select locally with `VITE_API_BASE=/api/error`.

For a local alternate profile, set `VITE_API_BASE` in a local environment file and restart Vite. Do not commit credentials or local environment files.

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

## QA and limitations

See `TEST_CASES.csv` for recorded actual outcomes. Do not mark a test as passed unless it has actually been executed and evidence captured. Record the browser name/version for each browser-based test; the current evidence set does not establish a complete browser/version matrix.

- The app uses static JSON fixtures, not a live business database.
- The current package scripts provide `dev`, `build` and `preview`; no automated test script is defined in `package.json`.
- The stylesheet is regular CSS (`src/App.css`), not CSS Modules or Styled Components.
- Cross-browser, viewport-specific and keyboard/accessibility claims require evidence from actual runs.

## Security and deployment

- Do not commit `node_modules/`, `dist/`, secrets or `.env.local`.
- Use the default `/api` profile for the production deployment.
- The `.gitignore` excludes `node_modules/`, `dist/` and `.env.local`.

## Maintainer

Ramesh Kumar
