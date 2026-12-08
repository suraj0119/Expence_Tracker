// Application constants, category definitions, and formatting utilities

export const TRANSACTION_TYPES = {
  INCOME: 'income',
  EXPENSE: 'expense',
};

export const INCOME_CATEGORIES = [
  'Salary',
  'Freelance',
  'Investments',
  'Bonus',
  'Gift',
  'Other Income',
];

export const EXPENSE_CATEGORIES = [
  'Food & Dining',
  'Housing & Rent',
  'Transportation',
  'Utilities',
  'Shopping',
  'Healthcare',
  'Entertainment',
  'Education',
  'Other Expense',
];

export const STORAGE_KEY = 'spendwise_transactions_v1';

/**
 * Returns today's local date formatted as YYYY-MM-DD for HTML date inputs.
 */
export function getTodayDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Formats a numeric value as USD currency (e.g., $1,250.00).
 */
export function formatCurrency(amount) {
  const numericAmount = Number(amount) || 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(numericAmount);
}

/**
 * Formats a YYYY-MM-DD date string into a readable short date (e.g., Dec 8, 2026).
 * Appending T00:00:00 ensures the date is parsed in local time rather than UTC.
 */
export function formatDate(dateString) {
  if (!dateString) return '';
  const parsed = new Date(`${dateString}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateString;

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(parsed);
}

/**
 * Generates sample transactions relative to the current date for quick demo testing.
 */
export function createSampleTransactions() {
  const today = new Date();
  const formatOffsetDate = (daysAgo) => {
    const date = new Date(today);
    date.setDate(today.getDate() - daysAgo);
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  };

  return [
    {
      id: 'sample-1',
      title: 'Monthly Software Engineering Salary',
      amount: 4800,
      type: TRANSACTION_TYPES.INCOME,
      category: 'Salary',
      date: formatOffsetDate(12),
      createdAt: Date.now() - 120000,
    },
    {
      id: 'sample-2',
      title: 'Apartment Rent',
      amount: 1450,
      type: TRANSACTION_TYPES.EXPENSE,
      category: 'Housing & Rent',
      date: formatOffsetDate(10),
      createdAt: Date.now() - 100000,
    },
    {
      id: 'sample-3',
      title: 'React Consulting Project',
      amount: 850,
      type: TRANSACTION_TYPES.INCOME,
      category: 'Freelance',
      date: formatOffsetDate(6),
      createdAt: Date.now() - 80000,
    },
    {
      id: 'sample-4',
      title: 'Weekly Grocery Shopping',
      amount: 142.75,
      type: TRANSACTION_TYPES.EXPENSE,
      category: 'Food & Dining',
      date: formatOffsetDate(4),
      createdAt: Date.now() - 60000,
    },
    {
      id: 'sample-5',
      title: 'Electric & Internet Bill',
      amount: 118.5,
      type: TRANSACTION_TYPES.EXPENSE,
      category: 'Utilities',
      date: formatOffsetDate(2),
      createdAt: Date.now() - 40000,
    },
    {
      id: 'sample-6',
      title: 'City Metro Pass',
      amount: 65,
      type: TRANSACTION_TYPES.EXPENSE,
      category: 'Transportation',
      date: formatOffsetDate(0),
      createdAt: Date.now() - 20000,
    },
  ];
}
