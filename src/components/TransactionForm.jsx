import { useState } from 'react';
import {
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
  TRANSACTION_TYPES,
  getTodayDate,
} from '../utils/constants';
import { EditIcon, PlusIcon } from './Icons';
import './TransactionForm.css';

/**
 * Controlled form for creating a new transaction or editing an existing one.
 * Uses a `key` prop from the parent so state resets cleanly when switching
 * between adding and editing transactions.
 */
function TransactionForm({
  onAddTransaction,
  onUpdateTransaction,
  editingTransaction,
  onCancelEdit,
  defaultType = TRANSACTION_TYPES.EXPENSE,
}) {
  const getInitialFormState = (type = defaultType) => {
    if (editingTransaction) {
      return {
        title: editingTransaction.title,
        amount: String(editingTransaction.amount),
        type: editingTransaction.type,
        category: editingTransaction.category,
        date: editingTransaction.date,
      };
    }

    const categories =
      type === TRANSACTION_TYPES.INCOME ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

    return {
      title: '',
      amount: '',
      type,
      category: categories[0],
      date: getTodayDate(),
    };
  };

  const [formData, setFormData] = useState(() => getInitialFormState(defaultType));
  const [errors, setErrors] = useState({});

  const availableCategories =
    formData.type === TRANSACTION_TYPES.INCOME
      ? INCOME_CATEGORIES
      : EXPENSE_CATEGORIES;

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    // Clear field-specific validation error as soon as the user edits it
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: '',
      }));
    }
  };

  const handleTypeChange = (nextType) => {
    const nextCategories =
      nextType === TRANSACTION_TYPES.INCOME
        ? INCOME_CATEGORIES
        : EXPENSE_CATEGORIES;

    setFormData((prev) => ({
      ...prev,
      type: nextType,
      // Reset category to the first valid option for the chosen type
      category: nextCategories.includes(prev.category)
        ? prev.category
        : nextCategories[0],
    }));

    if (errors.type || errors.category) {
      setErrors((prev) => ({ ...prev, type: '', category: '' }));
    }
  };

  const validateForm = () => {
    const nextErrors = {};
    const trimmedTitle = formData.title.trim();
    const numericAmount = Number(formData.amount);

    if (!trimmedTitle) {
      nextErrors.title = 'Please enter a transaction title.';
    } else if (trimmedTitle.length < 2) {
      nextErrors.title = 'Title must be at least 2 characters.';
    }

    if (formData.amount === '' || formData.amount === null) {
      nextErrors.amount = 'Please enter an amount.';
    } else if (Number.isNaN(numericAmount) || !Number.isFinite(numericAmount)) {
      nextErrors.amount = 'Please enter a valid number.';
    } else if (numericAmount <= 0) {
      nextErrors.amount = 'Amount must be greater than 0.';
    }

    if (
      formData.type !== TRANSACTION_TYPES.INCOME &&
      formData.type !== TRANSACTION_TYPES.EXPENSE
    ) {
      nextErrors.type = 'Please select a valid transaction type.';
    }

    if (!formData.category) {
      nextErrors.category = 'Please choose a category.';
    }

    if (!formData.date) {
      nextErrors.date = 'Please select a date.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    const transactionPayload = {
      title: formData.title.trim(),
      amount: Math.round(Number(formData.amount) * 100) / 100,
      type: formData.type,
      category: formData.category,
      date: formData.date,
    };

    if (editingTransaction) {
      onUpdateTransaction({
        ...editingTransaction,
        ...transactionPayload,
      });
    } else {
      onAddTransaction(transactionPayload);
      setFormData(getInitialFormState(formData.type));
    }

    setErrors({});
  };

  const isEditing = Boolean(editingTransaction);

  return (
    <section
      className={`form-card ${isEditing ? 'form-card--editing' : ''}`}
      aria-labelledby="transaction-form-heading"
    >
      <div className="form-card-header">
        <div className="form-header-title">
          <span
            className={`form-header-icon ${
              isEditing ? 'form-header-icon--edit' : ''
            }`}
          >
            {isEditing ? <EditIcon size={17} /> : <PlusIcon size={18} />}
          </span>
          <div>
            <h2 id="transaction-form-heading">
              {isEditing ? 'Edit Transaction' : 'Add Transaction'}
            </h2>
            <p className="form-subtitle">
              {isEditing
                ? 'Update the details below and save your changes.'
                : 'Record a new income or expense entry.'}
            </p>
          </div>
        </div>
      </div>

      <form className="transaction-form" onSubmit={handleSubmit} noValidate>
        {/* Transaction Type Toggle */}
        <div className="form-group">
          <span className="form-label">Transaction Type *</span>
          <div className="type-toggle" role="group" aria-label="Transaction Type">
            <button
              type="button"
              className={`type-btn ${
                formData.type === TRANSACTION_TYPES.EXPENSE
                  ? 'type-btn--expense-active'
                  : ''
              }`}
              onClick={() => handleTypeChange(TRANSACTION_TYPES.EXPENSE)}
              aria-pressed={formData.type === TRANSACTION_TYPES.EXPENSE}
            >
              Expense
            </button>
            <button
              type="button"
              className={`type-btn ${
                formData.type === TRANSACTION_TYPES.INCOME
                  ? 'type-btn--income-active'
                  : ''
              }`}
              onClick={() => handleTypeChange(TRANSACTION_TYPES.INCOME)}
              aria-pressed={formData.type === TRANSACTION_TYPES.INCOME}
            >
              Income
            </button>
          </div>
          {errors.type && <p className="form-error">{errors.type}</p>}
        </div>

        {/* Title */}
        <div className="form-group">
          <label htmlFor="tx-title" className="form-label">
            Title *
          </label>
          <input
            id="tx-title"
            type="text"
            className={`form-input ${errors.title ? 'form-input--error' : ''}`}
            placeholder={
              formData.type === TRANSACTION_TYPES.INCOME
                ? 'e.g., Monthly Salary, Freelance Invoice'
                : 'e.g., Grocery Run, Coffee, Rent'
            }
            value={formData.title}
            maxLength={80}
            onChange={(e) => handleFieldChange('title', e.target.value)}
          />
          {errors.title && <p className="form-error">{errors.title}</p>}
        </div>

        {/* Amount & Date */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="tx-amount" className="form-label">
              Amount ($) *
            </label>
            <input
              id="tx-amount"
              type="number"
              min="0.01"
              step="0.01"
              className={`form-input ${errors.amount ? 'form-input--error' : ''}`}
              placeholder="0.00"
              value={formData.amount}
              onChange={(e) => handleFieldChange('amount', e.target.value)}
            />
            {errors.amount && <p className="form-error">{errors.amount}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="tx-date" className="form-label">
              Date *
            </label>
            <input
              id="tx-date"
              type="date"
              className={`form-input ${errors.date ? 'form-input--error' : ''}`}
              value={formData.date}
              onChange={(e) => handleFieldChange('date', e.target.value)}
            />
            {errors.date && <p className="form-error">{errors.date}</p>}
          </div>
        </div>

        {/* Category */}
        <div className="form-group">
          <label htmlFor="tx-category" className="form-label">
            Category *
          </label>
          <select
            id="tx-category"
            className={`form-input ${errors.category ? 'form-input--error' : ''}`}
            value={formData.category}
            onChange={(e) => handleFieldChange('category', e.target.value)}
          >
            {availableCategories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {errors.category && <p className="form-error">{errors.category}</p>}
        </div>

        {/* Submit & Cancel Actions */}
        <div className="form-actions">
          <button
            type="submit"
            className={`submit-btn ${
              formData.type === TRANSACTION_TYPES.INCOME
                ? 'submit-btn--income'
                : 'submit-btn--expense'
            }`}
          >
            {isEditing ? 'Save Changes' : 'Add Transaction'}
          </button>

          {isEditing && (
            <button
              type="button"
              className="cancel-edit-btn"
              onClick={onCancelEdit}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default TransactionForm;
