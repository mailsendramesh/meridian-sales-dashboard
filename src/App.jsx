
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import './App.css';
import { ENDPOINTS } from './api';

const money = (value) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(Number(value) || 0);

const formatDate = (date) =>
  new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

function SummaryCard({ title, value, subtitle, icon, color }) {
  return (
    <article className="summary-card">
      <div className="summary-card-top">
        <span className={`summary-icon ${color}`}>{icon}</span>
        <span className="summary-label">{title}</span>
      </div>
      <div className="summary-value">{value}</div>
      <div className="summary-subtitle">{subtitle}</div>
    </article>
  );
}

function Sidebar({ open, onClose }) {
  return (
    <>
      {open && <button className="sidebar-overlay" onClick={onClose} aria-label="Close navigation" />}
      <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark">M</div>
          <div>
            <strong>MERIDIAN</strong>
            <small>COMMERCE</small>
          </div>
          <button className="sidebar-close" onClick={onClose} aria-label="Close menu">×</button>
        </div>

        <div className="nav-heading">WORKSPACE</div>
        <nav className="navigation" aria-label="Main navigation">
          <a href="#dashboard" className="nav-link active">
            <span>▦</span> Overview
          </a>
          <a href="#transactions" className="nav-link">
            <span>▤</span> Transactions
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="profile-avatar">MC</div>
          <div className="profile-info">
            <strong>Meridian Commerce</strong>
            <small>Administrator</small>
          </div>
        </div>
      </aside>
    </>
  );
}

function SortButton({ label, field, sort, onSort }) {
  const active = sort.field === field;
  const direction = active ? sort.direction : null;

  return (
    <button
      className="sort-button"
      onClick={() => onSort(field)}
      aria-label={`Sort by ${label}`}
      aria-sort={
        !active ? 'none' :
        direction === 'asc' ? 'ascending' : 'descending'
      }
    >
      {label}
      <span className="sort-indicator">
        {active ? (direction === 'asc' ? '↑' : '↓') : '↕'}
      </span>
    </button>
  );
}

function TransactionTable({ transactions, sort, onSort }) {
  if (transactions.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">⌕</div>
        <h3>No transactions found</h3>
        <p>Try changing your search or status filter.</p>
      </div>
    );
  }

  return (
    <div className="table-scroll">
      <table className="transaction-table">
        <thead>
          <tr>
            <th>Transaction ID</th>
            <th><SortButton label="Date" field="date" sort={sort} onSort={onSort} /></th>
            <th>Product</th>
            <th className="number-cell">Quantity</th>
            <th className="number-cell">Unit Price</th>
            <th className="number-cell"><SortButton label="Total" field="total" sort={sort} onSort={onSort} /></th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((item) => (
            <tr key={item.id}>
              <td className="transaction-id">{item.id}</td>
              <td>{formatDate(item.date)}</td>
              <td className="product-name">{item.product}</td>
              <td className="number-cell">{item.quantity}</td>
              <td className="number-cell">{money(item.unitPrice)}</td>
              <td className="number-cell total-cell">{money(item.total)}</td>
              <td>
                <span className={`status status-${item.status.toLowerCase()}`}>
                  <span className="status-dot" />
                  {item.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function App() {
  const [summary, setSummary] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [sort, setSort] = useState({ field: 'date', direction: 'desc' });
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const fetchDashboard = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const [summaryResponse, transactionsResponse] = await Promise.all([
        fetch(ENDPOINTS.summary),
        fetch(ENDPOINTS.transactions),
      ]);

      if (!summaryResponse.ok || !transactionsResponse.ok) {
        throw new Error('Unable to load dashboard data. Please try again.');
      }

      const [summaryData, transactionData] = await Promise.all([
        summaryResponse.json(),
        transactionsResponse.json(),
      ]);

      if (
        !Array.isArray(transactionData.transactions) ||
        !['INR'].includes(summaryData.currency) ||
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
      setError(err.message || 'Something went wrong while loading data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  const filteredTransactions = useMemo(() => {
    let result = transactions.filter((item) => {
      const term = search.trim().toLowerCase();

      const matchesSearch =
        item.id.toLowerCase().includes(term) ||
        item.product.toLowerCase().includes(term);

      const matchesStatus = status === 'All' || item.status === status;

      return matchesSearch && matchesStatus;
    });

    if (sort.field) {
      result = [...result].sort((a, b) => {
        let comparison;

        if (sort.field === 'date') {
          comparison = a.date.localeCompare(b.date);
        } else {
          comparison = Number(a.total) - Number(b.total);
        }

        return sort.direction === 'asc' ? comparison : -comparison;
      });
    }

    return result;
  }, [transactions, search, status, sort]);

  // Pagination is applied after search, status filtering, and sorting.
  const totalPages = Math.ceil(filteredTransactions.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedTransactions = filteredTransactions.slice(
    startIndex,
    startIndex + pageSize
  );
  const startRecord = filteredTransactions.length === 0 ? 0 : startIndex + 1;
  const endRecord = Math.min(startIndex + pageSize, filteredTransactions.length);

  // Return to page 1 whenever the user changes the result set.
  useEffect(() => {
    setCurrentPage(1);
  }, [search, status, sort]);

  // Keep the current page valid if the result count changes.
  useEffect(() => {
    if (totalPages === 0 && currentPage !== 1) {
      setCurrentPage(1);
    } else if (totalPages > 0 && currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const handleSort = (field) => {
    setSort((current) => ({
      field,
      direction:
        current.field === field && current.direction === 'asc'
          ? 'desc'
          : 'asc',
    }));
  };

  const resetFilters = () => {
    setSearch('');
    setStatus('All');
    setSort({ field: 'date', direction: 'desc' });
  };

  return (
    <div className="app-shell" id="dashboard">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />

      <main className="main-content">
        <header className="topbar">
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation"
          >
            ☰
          </button>

          <div className="breadcrumb">
            Workspace <span>/</span> <strong>Overview</strong>
          </div>

          <div className="header-right">
            <span className="live-indicator" />
            Live Dashboard
            <div className="header-avatar">MC</div>
          </div>
        </header>

        <section className="dashboard-content">
          <div className="page-heading">
            <div>
              <p className="eyebrow">BUSINESS INTELLIGENCE</p>
              <h1>Sales Overview</h1>
              <p className="page-description">
                Monitor your sales performance and transaction activity.
              </p>
            </div>
            <div className="report-date">November 2026 · All transactions</div>
          </div>

          {loading ? (
            <div className="loading-state" role="status">
              <div className="spinner" />
              Loading dashboard data...
            </div>
          ) : error ? (
            <div className="error-state" role="alert">
              <h3>Unable to load dashboard</h3>
              <p>{error}</p>
              <button className="primary-button" onClick={fetchDashboard}>
                Try Again
              </button>
            </div>
          ) : (
            <>
              <section className="summary-grid" aria-label="Sales summary">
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

              <section className="transactions-section" id="transactions">
                <div className="section-heading">
                  <div>
                    <h2>Recent Transactions</h2>
                    <p>Review and manage your transaction activity.</p>
                  </div>
                  <span className="record-count">
                    {filteredTransactions.length} of {transactions.length} records
                  </span>
                </div>

                <div className="filter-toolbar">
                  <div className="search-box">
                    <span>⌕</span>
                    <input
                      type="search"
                      placeholder="Search transaction ID or product..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      aria-label="Search transaction ID or product"
                    />
                  </div>

                  <label className="status-filter">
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

                  <button className="reset-button" onClick={resetFilters}>
                    ↺ Reset
                  </button>
                </div>

                <TransactionTable
                  transactions={paginatedTransactions}
                  sort={sort}
                  onSort={handleSort}
                />

                <div className="pagination-container" aria-label="Transaction pagination">
                  <div className="pagination-info">
                    Showing {startRecord}–{endRecord} of {filteredTransactions.length} records
                  </div>

                  <div className="pagination-actions">
                    <label className="page-size-control">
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
                      className="pagination-button"
                      onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                      disabled={currentPage === 1 || totalPages === 0}
                    >
                      Previous
                    </button>

                    <span className="page-number" aria-live="polite">
                      Page {totalPages === 0 ? 0 : currentPage} of {totalPages}
                    </span>

                    <button
                      type="button"
                      className="pagination-button"
                      onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
                      disabled={currentPage >= totalPages || totalPages === 0}
                    >
                      Next
                    </button>
                  </div>
                </div>
              </section>

              <footer className="page-footer">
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