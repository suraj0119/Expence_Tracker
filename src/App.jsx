import { useEffect, useState } from 'react';
import Dashboard from './components/Dashboard';
import Navbar from './components/Navbar';
import {
  TRANSACTION_TYPES,
  createSampleTransactions,
} from './utils/constants';
import { loadTransactions, saveTransactions } from './utils/storage';
import './App.css';

/**
 * Root application component managing transaction state, filters,
 * navigation views, and LocalStorage persistence.
 */
function App() {
  // Load initial transactions lazily from LocalStorage on first render
  const [transactions, setTransactions] = useState(() => loadTransactions());
  const [editingTransaction, setEditingTransaction] = useState(null);

  // Navigation and filter states
  const [activeNav, setActiveNav] = useState('dashboard');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Sync transactions to LocalStorage whenever the transactions array changes
  useEffect(() => {
    saveTransactions(transactions);
  }, [transactions]);

  // Add a new transaction with a unique ID and creation timestamp
  const handleAddTransaction = (newTransactionData) => {
    const newTransaction = {
      ...newTransactionData,
      id:
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : `tx-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      createdAt: Date.now(),
    };

    setTransactions((prev) => [newTransaction, ...prev]);
  };

  // Update an existing transaction and exit edit mode
  const handleUpdateTransaction = (updatedTransaction) => {
    setTransactions((prev) =>
      prev.map((tx) =>
        tx.id === updatedTransaction.id ? updatedTransaction : tx
      )
    );
    setEditingTransaction(null);
  };

  // Delete a transaction by ID and clear edit state if it was being edited
  const handleDeleteTransaction = (transactionId) => {
    setTransactions((prev) => prev.filter((tx) => tx.id !== transactionId));

    if (editingTransaction && editingTransaction.id === transactionId) {
      setEditingTransaction(null);
    }
  };

  // Switch active sidebar view and synchronize type filter accordingly
  const handleSelectNav = (navId) => {
    setActiveNav(navId);
    setSelectedCategory('all');

    if (navId === 'income') {
      setSelectedType(TRANSACTION_TYPES.INCOME);
    } else if (navId === 'expenses') {
      setSelectedType(TRANSACTION_TYPES.EXPENSE);
    } else {
      setSelectedType('all');
    }
  };

  const handleTypeChange = (nextType) => {
    setSelectedType(nextType);
    // Reset category filter when switching type to avoid empty mismatched selection
    setSelectedCategory('all');
  };

  const handleResetFilters = () => {
    if (activeNav !== 'income' && activeNav !== 'expenses') {
      setSelectedType('all');
    }
    setSelectedCategory('all');
  };

  const handleLoadSampleData = () => {
    setTransactions(createSampleTransactions());
    setEditingTransaction(null);
  };

  const handleClearAllData = () => {
    setTransactions([]);
    setEditingTransaction(null);
    setSelectedCategory('all');
  };

  // Filter and sort transactions (newest date first, then newest createdAt)
  const filteredTransactions = transactions
    .filter((tx) => {
      const matchesType =
        selectedType === 'all' || tx.type === selectedType;
      const matchesCategory =
        selectedCategory === 'all' || tx.category === selectedCategory;
      return matchesType && matchesCategory;
    })
    .sort((a, b) => {
      if (a.date !== b.date) {
        return b.date.localeCompare(a.date);
      }
      return (b.createdAt || 0) - (a.createdAt || 0);
    });

  return (
    <div className="app-shell">
      <Navbar
        activeNav={activeNav}
        onSelectNav={handleSelectNav}
        transactionCount={transactions.length}
        onLoadSampleData={handleLoadSampleData}
        onClearAllData={handleClearAllData}
      />

      <div className="app-main">
        <Dashboard
          activeNav={activeNav}
          transactions={transactions}
          filteredTransactions={filteredTransactions}
          selectedType={selectedType}
          selectedCategory={selectedCategory}
          editingTransaction={editingTransaction}
          onTypeChange={handleTypeChange}
          onCategoryChange={setSelectedCategory}
          onResetFilters={handleResetFilters}
          onAddTransaction={handleAddTransaction}
          onUpdateTransaction={handleUpdateTransaction}
          onDeleteTransaction={handleDeleteTransaction}
          onStartEdit={setEditingTransaction}
          onCancelEdit={() => setEditingTransaction(null)}
          onLoadSampleData={handleLoadSampleData}
        />
      </div>
    </div>
  );
}

export default App;
