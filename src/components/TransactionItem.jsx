import { useState } from 'react';
import {
  TRANSACTION_TYPES,
  formatCurrency,
  formatDate,
} from '../utils/constants';
import { CalendarIcon, EditIcon, TrashIcon } from './Icons';
import './TransactionItem.css';

/**
 * Renders a single transaction row with Edit and confirmed Delete actions.
 */
function TransactionItem({ transaction, onEdit, onDelete, isEditing }) {
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);

  const isIncome = transaction.type === TRANSACTION_TYPES.INCOME;

  const handleConfirmDelete = () => {
    onDelete(transaction.id);
    setIsConfirmingDelete(false);
  };

  return (
    <tr
      className={`transaction-row ${
        isEditing ? 'transaction-row--editing' : ''
      }`}
    >
      <td data-label="Title" className="tx-cell-title">
        <div className="tx-title-wrap">
          <span
            className={`tx-indicator ${
              isIncome ? 'tx-indicator--income' : 'tx-indicator--expense'
            }`}
            aria-hidden="true"
          />
          <span className="tx-title-text">{transaction.title}</span>
        </div>
      </td>

      <td data-label="Category">
        <span className="tx-category-badge">{transaction.category}</span>
      </td>

      <td data-label="Date" className="tx-cell-date">
        <span className="tx-date-wrap">
          <CalendarIcon size={14} />
          <span>{formatDate(transaction.date)}</span>
        </span>
      </td>

      <td data-label="Type">
        <span
          className={`tx-type-pill ${
            isIncome ? 'tx-type-pill--income' : 'tx-type-pill--expense'
          }`}
        >
          {isIncome ? 'Income' : 'Expense'}
        </span>
      </td>

      <td
        data-label="Amount"
        className={`tx-cell-amount ${
          isIncome ? 'tx-amount--income' : 'tx-amount--expense'
        }`}
      >
        {isIncome ? '+' : '-'}
        {formatCurrency(transaction.amount)}
      </td>

      <td data-label="Actions" className="tx-cell-actions">
        {isConfirmingDelete ? (
          <div className="tx-confirm-delete" role="group" aria-label="Confirm delete">
            <button
              type="button"
              className="tx-confirm-btn"
              onClick={handleConfirmDelete}
              aria-label={`Confirm delete ${transaction.title}`}
            >
              Delete
            </button>
            <button
              type="button"
              className="tx-cancel-btn"
              onClick={() => setIsConfirmingDelete(false)}
              aria-label="Cancel delete"
            >
              Cancel
            </button>
          </div>
        ) : (
          <div className="tx-action-group">
            <button
              type="button"
              className="tx-icon-btn tx-icon-btn--edit"
              onClick={() => onEdit(transaction)}
              aria-label={`Edit ${transaction.title}`}
              title="Edit transaction"
            >
              <EditIcon size={15} />
            </button>
            <button
              type="button"
              className="tx-icon-btn tx-icon-btn--delete"
              onClick={() => setIsConfirmingDelete(true)}
              aria-label={`Delete ${transaction.title}`}
              title="Delete transaction"
            >
              <TrashIcon size={15} />
            </button>
          </div>
        )}
      </td>
    </tr>
  );
}

export default TransactionItem;
