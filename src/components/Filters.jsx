import { IoFunnelOutline, IoCloseOutline } from 'react-icons/io5';
import { EXPENSE_CATEGORIES, SORT_OPTIONS } from '../utils/categories';

const Filters = ({ filters, updateFilter, resetFilters }) => {
  const hasActiveFilters = filters.category !== 'all' || 
    filters.type !== 'all' || 
    filters.dateFrom || 
    filters.dateTo;

  return (
    <div className="filters-bar">
      {/* Type filter chips */}
      <div style={{ display: 'flex', gap: 6 }}>
        <button
          className={`filter-chip ${filters.type === 'all' ? 'active' : ''}`}
          onClick={() => updateFilter('type', 'all')}
        >
          All
        </button>
        <button
          className={`filter-chip ${filters.type === 'income' ? 'active' : ''}`}
          onClick={() => updateFilter('type', 'income')}
        >
          Income
        </button>
        <button
          className={`filter-chip ${filters.type === 'expense' ? 'active' : ''}`}
          onClick={() => updateFilter('type', 'expense')}
        >
          Expense
        </button>
      </div>

      {/* Category filter */}
      <select
        className="filter-select"
        value={filters.category}
        onChange={(e) => updateFilter('category', e.target.value)}
      >
        <option value="all">All Categories</option>
        {EXPENSE_CATEGORIES.map(cat => (
          <option key={cat.value} value={cat.value}>{cat.label}</option>
        ))}
      </select>

      {/* Sort */}
      <select
        className="filter-select"
        value={filters.sort}
        onChange={(e) => updateFilter('sort', e.target.value)}
      >
        {SORT_OPTIONS.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>

      {/* Date Range */}
      <div className="filter-date-range">
        <input
          type="date"
          value={filters.dateFrom}
          onChange={(e) => updateFilter('dateFrom', e.target.value)}
          placeholder="From"
        />
        <span style={{ color: 'var(--text-tertiary)', fontSize: 12 }}>to</span>
        <input
          type="date"
          value={filters.dateTo}
          onChange={(e) => updateFilter('dateTo', e.target.value)}
          placeholder="To"
        />
      </div>

      {/* Reset */}
      {hasActiveFilters && (
        <button className="btn btn-ghost btn-sm" onClick={resetFilters}>
          <IoCloseOutline /> Clear
        </button>
      )}
    </div>
  );
};

export default Filters;
