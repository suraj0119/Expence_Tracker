import { ListIcon } from './Icons';
import TransactionItem from './TransactionItem';
import './TransactionList.css';

/**
 * Renders the transaction table/list along with empty states for
 * no data or no filter matches.
 */
function TransactionList({
  transactions,
  totalTransactionCount,
  editingTransactionId,
  onEdit,
  onDelete,
  onResetFilters,
  onLoadSampleData,
}) {
  return (
    <section className="list-card" aria-labelledby="transaction-list-heading">
      <div className="list-card-header">
        <div>
          <h2 id="transaction-list-heading">Transaction History</h2>
          <p className="list-card-subtitle">
            Showing {transactions.length} of {totalTransactionCount}{' '}
            {totalTransactionCount === 1 ? 'transaction' : 'transactions'}
          </p>
        </div>
      </div>

      {/* Empty state: no transactions recorded at all */}
      {totalTransactionCount === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">
            <ListIcon size={24} />
          </div>
          <h3>No transactions yet</h3>
          <p>
            Start tracking your personal finances by adding your first income or
            expense using the form, or load sample data to explore the dashboard.
          </p>
          <button
            type="button"
            className="empty-state-btn"
            onClick={onLoadSampleData}
          >
            Load Sample Transactions
          </button>
        </div>
      ) : transactions.length === 0 ? (
        /* Empty state: transactions exist, but filters exclude all of them */
        <div className="empty-state">
          <div className="empty-state-icon">
            <ListIcon size={24} />
          </div>
          <h3>No matching transactions</h3>
          <p>
            Try changing or clearing your active type and category filters to see
            your transactions.
          </p>
          <button
            type="button"
            className="empty-state-btn"
            onClick={onResetFilters}
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="transaction-table">
            <thead>
              <tr>
                <th scope="col">Title</th>
                <th scope="col">Category</th>
                <th scope="col">Date</th>
                <th scope="col">Type</th>
                <th scope="col">Amount</th>
                <th scope="col" className="th-actions">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction) => (
                <TransactionItem
                  key={transaction.id}
                  transaction={transaction}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  isEditing={editingTransactionId === transaction.id}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default TransactionList;
