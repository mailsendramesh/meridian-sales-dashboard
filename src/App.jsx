import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';

import styles from './styles/App.module.css';
import { ENDPOINTS } from './api';

import Sidebar from './components/Sidebar';
import SummaryCard from './components/SummaryCard';
import TransactionTable from './components/TransactionTable';

import { money } from './utils/formatters';

export default function App() {
  const [summary, setSummary] = useState(null);
  const [transactions, setTransactions] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');

  const [sort, setSort] = useState({
    field: 'date',
    direction: 'desc',
  });

  const [menuOpen, setMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Fetch dashboard data
  const fetchDashboard = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const [summaryResponse, transactionsResponse] =
        await Promise.all([
          fetch(ENDPOINTS.summary),
          fetch(ENDPOINTS.transactions),
        ]);

      if (!summaryResponse.ok || !transactionsResponse.ok) {
        throw new Error(
          'Unable to load dashboard data. Please try again.'
        );
      }

      const [summaryData, transactionData] =
        await Promise.all([
          summaryResponse.json(),
          transactionsResponse.json(),
        ]);

      if (
        !Array.isArray(transactionData.transactions) ||
        summaryData.currency !== 'INR' ||
        !Number.isFinite(Number(summaryData.revenue)) ||
        !Number.isFinite(Number(summaryData.orders)) ||
        !Number.isFinite(Number(summaryData.paidOrders)) ||
        !Number.isFinite(Number(summaryData.averageOrderValue))
      ) {
        throw new Error('The API returned invalid dashboard data.');
      }

      setSummary(summaryData);
      setTransactions(transactionData.transactions);

    } catch (err) {
      setError(
        err.message || 'Something went wrong while loading data.'
      );

    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  // Search and status filtering
  const filteredTransactions = useMemo(() => {
    let result = transactions.filter((item) => {
      const term = search.trim().toLowerCase();

      const matchesSearch =
        item.id.toLowerCase().includes(term) ||
        item.product.toLowerCase().includes(term);

      const matchesStatus =
        status === 'All' || item.status === status;

      return matchesSearch && matchesStatus;
    });

    // Sorting
    result = [...result].sort((a, b) => {
      let comparison;

      if (sort.field === 'date') {
        comparison = a.date.localeCompare(b.date);
      } else {
        comparison = Number(a.total) - Number(b.total);
      }

      return sort.direction === 'asc'
        ? comparison
        : -comparison;
    });

    return result;
  }, [transactions, search, status, sort]);

  // Pagination
  const totalPages = Math.ceil(
    filteredTransactions.length / pageSize
  );

  const startIndex = (currentPage - 1) * pageSize;

  const paginatedTransactions = filteredTransactions.slice(
    startIndex,
    startIndex + pageSize
  );

  const startRecord =
    filteredTransactions.length === 0 ? 0 : startIndex + 1;

  const endRecord = Math.min(
    startIndex + pageSize,
    filteredTransactions.length
  );

  // Reset page when search, filter or sort changes
  useEffect(() => {
    setCurrentPage(1);
  }, [search, status, sort]);

  // Keep page number valid
  useEffect(() => {
    if (totalPages === 0 && currentPage !== 1) {
      setCurrentPage(1);
    } else if (totalPages > 0 && currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  // Sorting handler
  const handleSort = (field) => {
    setSort((current) => ({
      field,
      direction:
        current.field === field &&
        current.direction === 'asc'
          ? 'desc'
          : 'asc',
    }));
  };

  // Reset all filters
  const resetFilters = () => {
    setSearch('');
    setStatus('All');

    setSort({
      field: 'date',
      direction: 'desc',
    });

    setCurrentPage(1);
  };

  return (
    <div className={styles['app-shell']} id="dashboard">

      {/* Sidebar */}
      <Sidebar
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
      />

      <main className={styles['main-content']}>

        {/* Header */}
        <header className={styles.topbar}>

          <button
            type="button"
            className={styles['menu-toggle']}
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation"
          >
            ☰
          </button>

          <div className={styles.breadcrumb}>
            Workspace <span>/</span> <strong>Overview</strong>
          </div>

          <div className={styles['header-right']}>
            <span className={styles['live-indicator']} />
            Live Dashboard

            <div className={styles['header-avatar']}>
              MC
            </div>
          </div>

        </header>

        <section className={styles['dashboard-content']}>

          {/* Page Heading */}
          <div className={styles['page-heading']}>

            <div>
              <p className={styles.eyebrow}>
                BUSINESS INTELLIGENCE
              </p>

              <h1>Sales Overview</h1>

              <p className={styles['page-description']}>
                Monitor your sales performance and transaction activity.
              </p>
            </div>

            <div className={styles['report-date']}>
              November 2026 · All transactions
            </div>

          </div>

          {/* Loading */}
          {loading ? (

            <div
              className={styles['loading-state']}
              role="status"
            >
              <div className={styles.spinner} />
              Loading dashboard data...
            </div>

          ) : error ? (

            /* Error */
            <div
              className={styles['error-state']}
              role="alert"
            >
              <h3>Unable to load dashboard</h3>

              <p>{error}</p>

              <button
                type="button"
                className={styles['primary-button']}
                onClick={fetchDashboard}
              >
                Try Again
              </button>
            </div>

          ) : (

            <>

              {/* Summary Cards */}
              <section
                className={styles['summary-grid']}
                aria-label="Sales summary"
              >

                <SummaryCard
                  title="Net Sales"
                  value={money(summary.revenue)}
                  subtitle="Paid transactions only"
                  icon="₹"
                  color="teal"
                />

                <SummaryCard
                  title="Total Orders"
                  value={summary.orders.toLocaleString('en-IN')}
                  subtitle="Across all statuses"
                  icon="▤"
                  color="blue"
                />

                <SummaryCard
                  title="Paid Orders"
                  value={summary.paidOrders.toLocaleString('en-IN')}
                  subtitle="Successfully completed"
                  icon="✓"
                  color="green"
                />

                <SummaryCard
                  title="Average Paid Order"
                  value={money(summary.averageOrderValue)}
                  subtitle="Average paid transaction"
                  icon="↗"
                  color="purple"
                />

              </section>

              {/* Transactions */}
              <section
                className={styles['transactions-section']}
                id="transactions"
              >

                <div className={styles['section-heading']}>

                  <div>
                    <h2>Recent Transactions</h2>

                    <p>
                      Review and manage your transaction activity.
                    </p>
                  </div>

                  <span className={styles['record-count']}>
                    {filteredTransactions.length} of {transactions.length} records
                  </span>

                </div>

                {/* Search and Filters */}
                <div className={styles['filter-toolbar']}>

                  <div className={styles['search-box']}>

                    <span>⌕</span>

                    <input
                      type="search"
                      placeholder="Search transaction ID or product..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      aria-label="Search transaction ID or product"
                    />

                  </div>

                  <label className={styles['status-filter']}>

                    <span>Status:</span>

                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                      aria-label="Filter by status"
                    >
                      <option value="All">All statuses</option>
                      <option value="Paid">Paid</option>
                      <option value="Pending">Pending</option>
                      <option value="Refunded">Refunded</option>
                    </select>

                  </label>

                  <button
                    type="button"
                    className={styles['reset-button']}
                    onClick={resetFilters}
                  >
                    ↺ Reset
                  </button>

                </div>

                {/* Transaction Table */}
                <TransactionTable
                  transactions={paginatedTransactions}
                  sort={sort}
                  onSort={handleSort}
                />

                {/* Pagination */}
                <div
                  className={styles['pagination-container']}
                  aria-label="Transaction pagination"
                >

                  <div className={styles['pagination-info']}>
                    Showing {startRecord}–{endRecord} of{' '}
                    {filteredTransactions.length} records
                  </div>

                  <div className={styles['pagination-actions']}>

                    <label className={styles['page-size-control']}>

                      Rows per page

                      <select
                        value={pageSize}
                        onChange={(e) => {
                          setPageSize(Number(e.target.value));
                          setCurrentPage(1);
                        }}
                        aria-label="Rows per page"
                      >
                        <option value={10}>10</option>
                        <option value={20}>20</option>
                        <option value={50}>50</option>
                      </select>

                    </label>

                    <button
                      type="button"
                      className={styles['pagination-button']}
                      onClick={() =>
                        setCurrentPage((page) =>
                          Math.max(1, page - 1)
                        )
                      }
                      disabled={
                        currentPage === 1 || totalPages === 0
                      }
                    >
                      Previous
                    </button>

                    <span
                      className={styles['page-number']}
                      aria-live="polite"
                    >
                      Page {totalPages === 0 ? 0 : currentPage} of {totalPages}
                    </span>

                    <button
                      type="button"
                      className={styles['pagination-button']}
                      onClick={() =>
                        setCurrentPage((page) =>
                          Math.min(totalPages, page + 1)
                        )
                      }
                      disabled={
                        currentPage >= totalPages || totalPages === 0
                      }
                    >
                      Next
                    </button>

                  </div>

                </div>

              </section>

              {/* Footer */}
              <footer className={styles['page-footer']}>

                <span>© 2026 Meridian Commerce</span>

                <span>Sales Dashboard</span>

              </footer>

            </>
          )}

        </section>

      </main>
    </div>
  );
}