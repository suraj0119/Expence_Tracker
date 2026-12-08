import { STORAGE_KEY } from './constants';

/**
 * Loads saved transactions from browser LocalStorage.
 * Safely handles missing, malformed, or corrupted JSON data.
 */
export function loadTransactions() {
  try {
    const rawData = localStorage.getItem(STORAGE_KEY);
    if (!rawData) {
      return [];
    }

    const parsed = JSON.parse(rawData);
    if (!Array.isArray(parsed)) {
      return [];
    }

    // Filter out any invalid items so UI rendering always receives clean objects
    return parsed.filter(
      (item) =>
        item &&
        typeof item.id === 'string' &&
        typeof item.title === 'string' &&
        typeof item.amount === 'number' &&
        Number.isFinite(item.amount) &&
        (item.type === 'income' || item.type === 'expense') &&
        typeof item.category === 'string' &&
        typeof item.date === 'string'
    );
  } catch (error) {
    console.error('Failed to load transactions from localStorage:', error);
    return [];
  }
}

/**
 * Persists the current transactions array to browser LocalStorage.
 */
export function saveTransactions(transactions) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  } catch (error) {
    console.error('Failed to save transactions to localStorage:', error);
  }
}
