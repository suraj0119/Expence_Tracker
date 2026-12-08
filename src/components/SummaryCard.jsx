import { formatCurrency } from '../utils/constants';
import './SummaryCard.css';

/**
 * Displays a single financial metric card (Available Balance, Total Income, or Total Expenses).
 */
function SummaryCard({ title, amount, variant = 'balance', subtitle, icon }) {
  // Determine whether balance is positive or negative for clear visual feedback
  const isNegativeBalance = variant === 'balance' && amount < 0;

  return (
    <article className={`summary-card summary-card--${variant}`}>
      <div className="summary-card-top">
        <span className="summary-card-title">{title}</span>
        <span className={`summary-card-icon summary-card-icon--${variant}`}>
          {icon}
        </span>
      </div>

      <p
        className={`summary-card-amount ${
          isNegativeBalance ? 'summary-card-amount--negative' : ''
        }`}
      >
        {formatCurrency(amount)}
      </p>

      {subtitle && <p className="summary-card-subtitle">{subtitle}</p>}
    </article>
  );
}

export default SummaryCard;
