import {
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
  TRANSACTION_TYPES,
} from '../utils/constants';
import { FilterIcon } from './Icons';
import './CategoryFilter.css';

/**
 * Filter bar allowing users to narrow transactions by type (All/Income/Expense)
 * and by category.
 */
function CategoryFilter({
  selectedType,
  onTypeChange,
  selectedCategory,
  onCategoryChange,
  onResetFilters,
  lockTypeFilter = false,
}) {
  // Dynamically display categories relevant to the currently selected type
  const categoryOptions =
    selectedType === TRANSACTION_TYPES.INCOME
      ? INCOME_CATEGORIES
      : selectedType === TRANSACTION_TYPES.EXPENSE
      ? EXPENSE_CATEGORIES
      : [...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES];

  const hasActiveFilters =
    (!lockTypeFilter && selectedType !== 'all') || selectedCategory !== 'all';

  return (
    <div className="filter-bar" role="region" aria-label="Transaction filters">
      <div className="filter-bar-left">
        <span className="filter-label">
          <FilterIcon size={15} />
          <span>Filter</span>
        </span>

        {!lockTypeFilter && (
          <div className="filter-pills" role="group" aria-label="Filter by type">
            <button
              type="button"
              className={`filter-pill ${
                selectedType === 'all' ? 'filter-pill--active' : ''
              }`}
              onClick={() => onTypeChange('all')}
            >
              All
            </button>
            <button
              type="button"
              className={`filter-pill ${
                selectedType === TRANSACTION_TYPES.INCOME
                  ? 'filter-pill--income'
                  : ''
              }`}
              onClick={() => onTypeChange(TRANSACTION_TYPES.INCOME)}
            >
              Income
            </button>
            <button
              type="button"
              className={`filter-pill ${
                selectedType === TRANSACTION_TYPES.EXPENSE
                  ? 'filter-pill--expense'
                  : ''
              }`}
              onClick={() => onTypeChange(TRANSACTION_TYPES.EXPENSE)}
            >
              Expense
            </button>
          </div>
        )}
      </div>

      <div className="filter-bar-right">
        <label htmlFor="category-filter-select" className="sr-only">
          Filter by category
        </label>
        <select
          id="category-filter-select"
          className="filter-select"
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <option value="all">All Categories</option>
          {categoryOptions.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        {hasActiveFilters && (
          <button
            type="button"
            className="filter-reset-btn"
            onClick={onResetFilters}
          >
            Reset
          </button>
        )}
      </div>
    </div>
  );
}

export default CategoryFilter;
