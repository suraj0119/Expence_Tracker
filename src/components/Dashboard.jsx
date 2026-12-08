import { useRef } from 'react';
import { TRANSACTION_TYPES, formatCurrency } from '../utils/constants';
import CategoryFilter from './CategoryFilter';
import { ExpenseIcon, IncomeIcon, WalletIcon } from './Icons';
import SummaryCard from './SummaryCard';
import TransactionForm from './TransactionForm';
import TransactionList from './TransactionList';
import './Dashboard.css';

const VIEW_METADATA = {
  dashboard: {
    title: 'Financial Dashboard',
    subtitle: 'Track your income, expenses, and available balance in one place.',
  },
  transactions: {
    title: 'All Transactions',
    subtitle: 'Review, filter, edit, or delete any recorded transaction.',
  },
  income: {
    title: 'Income Overview',
    subtitle: 'Monitor all incoming earnings across your income categories.',
  },
  expenses: {
    title: 'Expenses Overview',
    subtitle: 'Analyze your spending habits and manage outgoing expenses.',
  },
};

/**
 * Main Dashboard view combining SummaryCards, TransactionForm, CategoryFilter,
 * category spending breakdown, and TransactionList.
 */
function Dashboard({
  activeNav,
  transactions,
  filteredTransactions,
  selectedType,
  selectedCategory,
  editingTransaction,
  onTypeChange,
  onCategoryChange,
  onResetFilters,
  onAddTransaction,
  onUpdateTransaction,
  onDeleteTransaction,
  onStartEdit,
  onCancelEdit,
  onLoadSampleData,
}) {
  const formSectionRef = useRef(null);

  // Calculate overall financial totals
  const totalIncome = transactions
    .filter((tx) => tx.type === TRANSACTION_TYPES.INCOME)
    .reduce((sum, tx) => sum + tx.amount, 0);

  const totalExpenses = transactions
    .filter((tx) => tx.type === TRANSACTION_TYPES.EXPENSE)
    .reduce((sum, tx) => sum + tx.amount, 0);

  const availableBalance = totalIncome - totalExpenses;

  const incomeCount = transactions.filter(
    (tx) => tx.type === TRANSACTION_TYPES.INCOME
  ).length;
  const expenseCount = transactions.filter(
    (tx) => tx.type === TRANSACTION_TYPES.EXPENSE
  ).length;

  // Group expense amounts by category for the visual breakdown widget
  const expenseCategoryTotals = transactions
    .filter((tx) => tx.type === TRANSACTION_TYPES.EXPENSE)
    .reduce((acc, tx) => {
      acc[tx.category] = (acc[tx.category] || 0) + tx.amount;
      return acc;
    }, {});

  const sortedExpenseCategories = Object.entries(expenseCategoryTotals)
    .sort(([, amountA], [, amountB]) => amountB - amountA)
    .slice(0, 5);

  const handleEditWithScroll = (transaction) => {
    onStartEdit(transaction);
    formSectionRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
    });
  };

  const viewInfo = VIEW_METADATA[activeNav] || VIEW_METADATA.dashboard;
  const isTypeLocked = activeNav === 'income' || activeNav === 'expenses';
  const defaultFormType =
    activeNav === 'income'
      ? TRANSACTION_TYPES.INCOME
      : TRANSACTION_TYPES.EXPENSE;

  return (
    <main className="dashboard">
      {/* Page Header */}
      <div className="dashboard-header">
        <div>
          <h2 className="dashboard-title">{viewInfo.title}</h2>
          <p className="dashboard-subtitle">{viewInfo.subtitle}</p>
        </div>
      </div>

      {/* Summary Cards Grid */}
      <section className="summary-grid" aria-label="Financial summary">
        <SummaryCard
          title="Available Balance"
          amount={availableBalance}
          variant="balance"
          subtitle={
            availableBalance >= 0
              ? 'Net positive cash flow'
              : 'Expenses exceed income'
          }
          icon={<WalletIcon size={20} />}
        />

        <SummaryCard
          title="Total Income"
          amount={totalIncome}
          variant="income"
          subtitle={`${incomeCount} ${
            incomeCount === 1 ? 'income entry' : 'income entries'
          }`}
          icon={<IncomeIcon size={20} />}
        />

        <SummaryCard
          title="Total Expenses"
          amount={totalExpenses}
          variant="expense"
          subtitle={`${expenseCount} ${
            expenseCount === 1 ? 'expense entry' : 'expense entries'
          }`}
          icon={<ExpenseIcon size={20} />}
        />
      </section>

      {/* Main Content Grid: Form + Breakdown on Left, Filter + List on Right */}
      <div className="dashboard-content">
        <div className="dashboard-left-column" ref={formSectionRef}>
          <TransactionForm
            key={editingTransaction ? editingTransaction.id : `new-${defaultFormType}`}
            onAddTransaction={onAddTransaction}
            onUpdateTransaction={onUpdateTransaction}
            editingTransaction={editingTransaction}
            onCancelEdit={onCancelEdit}
            defaultType={defaultFormType}
          />

          {/* Top Expense Categories Breakdown (shown when expenses exist) */}
          {sortedExpenseCategories.length > 0 && (
            <section
              className="breakdown-card"
              aria-labelledby="expense-breakdown-heading"
            >
              <div className="breakdown-header">
                <h3 id="expense-breakdown-heading">Top Expense Categories</h3>
                <span className="breakdown-total">
                  {formatCurrency(totalExpenses)}
                </span>
              </div>

              <ul className="breakdown-list">
                {sortedExpenseCategories.map(([category, amount]) => {
                  const percentage =
                    totalExpenses > 0
                      ? Math.round((amount / totalExpenses) * 100)
                      : 0;

                  return (
                    <li key={category} className="breakdown-item">
                      <div className="breakdown-row">
                        <span className="breakdown-category">{category}</span>
                        <span className="breakdown-values">
                          {formatCurrency(amount)}{' '}
                          <span className="breakdown-percent">
                            ({percentage}%)
                          </span>
                        </span>
                      </div>
                      <div className="breakdown-track" aria-hidden="true">
                        <div
                          className="breakdown-fill"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
        </div>

        <div className="dashboard-right-column">
          <CategoryFilter
            selectedType={selectedType}
            onTypeChange={onTypeChange}
            selectedCategory={selectedCategory}
            onCategoryChange={onCategoryChange}
            onResetFilters={onResetFilters}
            lockTypeFilter={isTypeLocked}
          />

          <TransactionList
            transactions={filteredTransactions}
            totalTransactionCount={transactions.length}
            editingTransactionId={editingTransaction?.id || null}
            onEdit={handleEditWithScroll}
            onDelete={onDeleteTransaction}
            onResetFilters={onResetFilters}
            onLoadSampleData={onLoadSampleData}
          />
        </div>
      </div>
    </main>
  );
}

export default Dashboard;
