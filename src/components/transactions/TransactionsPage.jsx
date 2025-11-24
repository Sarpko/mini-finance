import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchTransactions,
  fetchExchangeRates,
  selectConvertedFilteredTransactions,
  selectTransactionsStatus,
  selectDisplayCurrency,
  setDisplayCurrency,
  setFilter,
  clearFilters,
  selectFilters
} from '../../slices/transactionsSlice';
import Balance from './Balance';
import Charts from './Charts';
import TransactionCard from './TransactionCard';
import AddTransactionForm from './AddTransactionForm';
import './TransactionsPage.css';


const TransactionsPage = () => {
  const dispatch = useDispatch();
  const status = useSelector(selectTransactionsStatus);
  const filters = useSelector(selectFilters);
  const displayCurrency = useSelector(selectDisplayCurrency);
  const convertedTransactions = useSelector(selectConvertedFilteredTransactions);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchTransactions());
    }
  }, [status, dispatch]);

  useEffect(() => {
    // Fetch exchange rates when component mounts or display currency changes
    dispatch(fetchExchangeRates('USD'));
  }, [dispatch, displayCurrency]);

  const handleCurrencyChange = (e) => {
    dispatch(setDisplayCurrency(e.target.value));
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    dispatch(setFilter({ [name]: value }));
  };

  const handleClearFilters = () => {
    dispatch(clearFilters());
  };

  return (
    <div className="transactions-page">
      <header className="page-header">
        <div className="header-content">
          <h1>💎 Mini Finance</h1>
        </div>
        <div className="header-actions">
          <div className="currency-selector">
            <label htmlFor="displayCurrency">Display in:</label>
            <select
              id="displayCurrency"
              value={displayCurrency}
              onChange={handleCurrencyChange}
            >
              <option value="USD">USD ($)</option>
              <option value="TRY">TRY (₺)</option>
            </select>
          </div>
          <button className="add-btn" onClick={() => setIsFormOpen(true)}>
            + New Transaction
          </button>
        </div>
      </header>

      <div className="page-content">
        {/* Balance Section */}
        <section className="balance-section">
          <Balance />
        </section>

        {/* Charts Section */}
        <section className="charts-section">
          <Charts />
        </section>

        {/* Filters Section */}
        <section className="filters-section">
          <h2>Transactions</h2>
          <div className="filters">
            <div className="filter-group">
              <label htmlFor="category">Category:</label>
              <select
                id="category"
                name="category"
                value={filters.category}
                onChange={handleFilterChange}
              >
                <option value="all">All</option>
                  <option value="Salary">Salary</option>
                  <option value="Freelance">Freelance</option>
                  <option value="Investment">Investment</option>
                  <option value="Groceries">Groceries</option>
                  <option value="Bills">Bills</option>
                  <option value="Transportation">Transportation</option>
                  <option value="Entertainment">Entertainment</option>
                  <option value="Health">Health</option>
                  <option value="Education">Education</option>
                  <option value="Other">Other</option>
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="startDate">Start Date:</label>
              <input
                type="date"
                id="startDate"
                name="startDate"
                value={filters.startDate || ''}
                onChange={handleFilterChange}
              />
            </div>

            <div className="filter-group">
              <label htmlFor="endDate">End Date:</label>
              <input
                type="date"
                id="endDate"
                name="endDate"
                value={filters.endDate || ''}
                onChange={handleFilterChange}
              />
            </div>

            <button className="clear-filters-btn" onClick={handleClearFilters}>
              Clear Filters
            </button>
          </div>
        </section>

        {/* Transactions List - Unified Currency Display */}
        <section className="transactions-section">
          {status === 'loading' && (
            <div className="loading">Loading...</div>
          )}

          {status === 'failed' && (
            <div className="error">
              <p>An error occurred while loading data.</p>
              <p className="error-hint">Check if JSON Server is running: <code>npx json-server --watch db.json --port 5000</code></p>
            </div>
          )}

          {status === 'succeeded' && convertedTransactions.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">📊</div>
              <h3>No transactions yet</h3>
              <p>Start by adding a new transaction!</p>
            </div>
          )}

          {status === 'succeeded' && convertedTransactions.length > 0 && (
            <div className="transactions-list">
              {convertedTransactions.map(transaction => (
                <TransactionCard key={transaction.id} transaction={transaction} />
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Add Transaction Modal */}
      <AddTransactionForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
      />
    </div>
  );
};

export default TransactionsPage;
