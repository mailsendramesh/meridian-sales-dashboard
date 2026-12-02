# Meridian Commerce — Sales Dashboard

Responsive React 18 + Vite dashboard for reviewing Meridian Commerce sales metrics and transaction logs. The deployed application uses the default static JSON fixture profile.

## Project links

- Live HTTPS deployment: https://meridian-sales-dashboard.vercel.app/
- Public source repository: https://github.com/mailsendramesh/meridian-sales-dashboard

## Features

- Four summary metrics: Net Sales, Total Orders, Paid Orders and Average Paid Order.
- Transaction table with transaction ID, date, product, quantity, unit price, total and status.
- Case-insensitive search by transaction ID or product.
- Status filter: All, Paid, Pending and Refunded.
- Combined search and status filtering.
- Ascending/descending sorting by date and total.
- Reset control.
- Client-side pagination with 10, 20 or 50 rows per page, Previous/Next buttons and page/record indicators.
- Loading, API error/retry, empty fixture and no-match states.
- Responsive sidebar/navigation and INR/date formatting.

## Requirements

- Node.js 22 (project brief requirement)
- npm

## Install and run locally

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

Vite writes the production build to `dist/`.

## Component structure and props

The dashboard is separated into reusable functional components:

| Component file | Props | Responsibility |
|---|---|---|
| `src/App.jsx` — `App` | None | Fetches data and owns loading/error, search, status, sort, sidebar and pagination state; composes the page. |
| `src/components/SummaryCard.jsx` — `SummaryCard` | `title`, `value`, `subtitle`, `icon`, `color` | Displays one sales KPI card. |
| `src/components/Sidebar.jsx` — `Sidebar` | `open`, `onClose` | Displays responsive navigation and account footer. |
| `src/components/SortButton.jsx` — `SortButton` | `label`, `field`, `sort`, `onSort` | Displays sort direction and requests a sort change. |
| `src/components/TransactionTable.jsx` — `TransactionTable` | `transactions`, `sort`, `onSort` | Displays transaction rows, sortable Date/Total headings and no-match state. |

### State and data flow

- `summary`: summary response object.
- `transactions`: complete transaction array returned by the API.
- `loading`, `error`: request lifecycle and error display state.
- `search`, `status`: active search term and status filter.
- `sort`: selected sort field and ascending/descending direction.
- `menuOpen`: mobile sidebar visibility.
- `currentPage`, `pageSize`: pagination state. Page-size choices are 10, 20 and 50.

Search and status filtering are applied before sorting and pagination. A search, status or sort change resets pagination to page 1.

The React entry point is `src/main.jsx`. Endpoint constants are in `src/api.js`. Currency and date formatting helpers are in `src/utils/formatters.js`.

## CSS Modules

The dashboard uses CSS Modules. The shared module is `src/styles/App.module.css`; components import it as `styles` and reference local classes through the imported mapping (for example, `styles['summary-card']`). This keeps selectors locally scoped while preserving the existing visual design.

`src/App.css` is retained as an old stylesheet backup and is not imported by the current application. The active styling is in `src/styles/App.module.css`.

## API integration

The frontend makes two static GET requests:

- `GET {API_BASE}/summary.json`
- `GET {API_BASE}/transactions.json`

`src/api.js` reads `import.meta.env.VITE_API_BASE`; if it is not set, it falls back to `import.meta.env.BASE_URL + "api"`. The checked-in `.env.example` sets `VITE_API_BASE=/api`.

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

The transaction fixture contains 36 rows. Fixture status totals are 28 Paid, 4 Pending and 4 Refunded. Amounts are in INR, dates use ISO `YYYY-MM-DD`, and each transaction record contains `id`, `date`, `product`, `quantity`, `unitPrice`, `total` and `status`.

The summary cards display the summary endpoint values. The table filters and sorts the transaction records on the client; they do not rewrite the summary totals.

### Fixture profiles

- **Default:** `/api` — 36 transactions and the summary values above. This is the profile for production.
- **Empty:** `/api/empty` — `public/api/empty/summary.json` returns zero metrics and `public/api/empty/transactions.json` returns an empty transactions array.
- **Error:** `/api/error` — `public/api/error/README.txt` documents that both JSON response files are intentionally absent so the fetch-error/retry path can be exercised.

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
│   ├── components/
│   │   ├── Sidebar.jsx
│   │   ├── SortButton.jsx
│   │   ├── SummaryCard.jsx
│   │   └── TransactionTable.jsx
│   ├── styles/
│   │   └── App.module.css
│   ├── utils/
│   │   └── formatters.js
│   ├── api.js
│   ├── App.jsx
│   ├── App.css              # Legacy backup; not imported
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## QA, evidence and limitations

The supplied acceptance checklist is `INPUT_FILES/TEST_CASES.csv` (T01–T14). The repository-level record is `TEST_CASES.csv`. It distinguishes outcomes supported by screenshots/build results from developer-reported results and identifies browser/version evidence that was not supplied.

- The current app uses static JSON fixtures, not a live database or transactional backend.
- The package scripts are `dev`, `build` and `preview`; `package.json` does not define an automated test script.
- Chrome 158.0.0.0 is the browser version recorded for supplied browser evidence. Firefox and Safari execution are not evidenced in the current test record.
- Viewport-specific, keyboard/accessibility and browser-console claims should be supported by actual test evidence. Do not claim WCAG 2.2 AA certification.

## Security and handover

- The repository contains the source, package configuration and default/empty/error fixture profiles.
- `.gitignore` excludes `node_modules/`, `dist/` and `.env.local`.
- Do not commit credentials, secrets or `.env.local`.
- The public repository and live deployment should be opened in a signed-out/private browser session before reviewer handover.

## Maintainer

Ramesh Kumar
