import React from 'react';
import { useFinance } from '../../context/FinanceContext';
import '../../styles/Transactions.css';

export const TransactionFilters = () => {
  const { filters, updateFilters, resetFilters, getCategories } = useFinance();
  const categories = getCategories();

  return (
    <div className="filters">
      <div className="filter-group">
        <input
          type="text"
          placeholder="Search transactions..."
          value={filters.searchTerm}
          onChange={(e) => updateFilters({ searchTerm: e.target.value })}
          className="filter-input"
        />
      </div>

      <div className="filter-group">
        <label>Category</label>
        <select
          value={filters.category}
          onChange={(e) => updateFilters({ category: e.target.value })}
          className="filter-select"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Type</label>
        <select
          value={filters.type}
          onChange={(e) => updateFilters({ type: e.target.value })}
          className="filter-select"
        >
          <option value="All">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Sort By</label>
        <select
          value={filters.sortBy}
          onChange={(e) => updateFilters({ sortBy: e.target.value })}
          className="filter-select"
        >
          <option value="date">Date</option>
          <option value="amount">Amount</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Order</label>
        <select
          value={filters.sortOrder}
          onChange={(e) => updateFilters({ sortOrder: e.target.value })}
          className="filter-select"
        >
          <option value="desc">Descending</option>
          <option value="asc">Ascending</option>
        </select>
      </div>

      <button onClick={resetFilters} className="btn btn-secondary">
        Reset Filters
      </button>
    </div>
  );
};
