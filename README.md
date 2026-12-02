# Meridian Commerce — Sales Dashboard

A responsive React dashboard for reviewing Meridian Commerce sales metrics and transaction activity.

## Live application

- Production URL: https://meridian-sales-dashboard.vercel.app/
- GitHub repository: https://github.com/mailsendramesh/meridian-sales-dashboard

## Features implemented

- Sales overview with four summary cards:
  - Net Sales
  - Total Orders
  - Paid Orders
  - Average Paid Order
- Transaction table with transaction ID, date, product, quantity, unit price, total, and status.
- Search by transaction ID or product.
- Status filter (All, Paid, Pending, Refunded).
- Reset control for search, status, and sorting.
- Sorting by date and total amount.
- Client-side pagination with 10, 20, or 50 rows per page.
- Previous/Next navigation and visible record/page counts.
- Loading and error states, including a retry action.
- Responsive sidebar navigation for Overview and Transactions.
- INR currency formatting and Indian date formatting.

## Technology

- React
- Vite
- JavaScript (ES modules)
- CSS
- Static JSON data files

## Requirements

- Node.js (LTS recommended)
- npm

## Local setup

1. Clone the repository:

   ```bash
   git clone https://github.com/mailsendramesh/meridian-sales-dashboard.git
   ```

2. Enter the project directory:

   ```bash
   cd meridian-sales-dashboard
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the Vite development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build

Run:

```bash
npm run build
```

Vite writes the production output to `dist/`.

To preview the production build locally:

```bash
npm run preview
```

## Data and API configuration

The frontend reads the summary and transaction JSON resources through `src/api.js`. The default API base is derived from Vite's `BASE_URL`, and the endpoint files are:

- `api/summary.json`
- `api/transactions.json`

The repository includes static JSON data under `public/api/`. This implementation uses static JSON resources; it should not be described as a connected production database or a live transactional backend.

If a different API base is required, configure `VITE_API_BASE_URL` in the deployment environment and ensure that the configured service returns the expected JSON structure.

### Expected data shape

The summary response must include:

- `currency` with value `INR`
- `revenue`
- `orders`
- `paidOrders`
- `averageOrderValue`

The transactions response must include a `transactions` array. Each transaction row is expected to provide:

- `id`
- `date`
- `product`
- `quantity`
- `unitPrice`
- `total`
- `status`

Supported status values in the current interface are `Paid`, `Pending`, and `Refunded`.

## Project structure

```text
meridian-sales-dashboard/
├── public/
│   └── api/
│       ├── summary.json
│       └── transactions.json
├── src/
│   ├── api.js
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

The exact repository may contain additional generated or configuration files.

## Pagination behavior

Pagination is applied after search, status filtering, and sorting. Changing the search term, status, or sort order returns the table to page 1. The page-size selector supports 10, 20, and 50 rows.

## QA and known limitations

See `TEST_CASES.csv` for the current verification record. Tests that have not been manually executed are explicitly marked `Not Run`.

- The current data source is static JSON, not a live business database.
- No automated test script was confirmed in the supplied project files.
- Responsive behavior, cross-browser compatibility, and accessibility require additional verification before making formal compliance claims.
- The project currently uses a regular external stylesheet (`App.css`), not CSS Modules or Styled Components.

## Maintainer

Ramesh Kumar
