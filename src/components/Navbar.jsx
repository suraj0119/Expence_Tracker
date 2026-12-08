import { useState } from 'react';
import {
  CloseIcon,
  DashboardIcon,
  DatabaseIcon,
  ExpenseIcon,
  IncomeIcon,
  ListIcon,
  MenuIcon,
  WalletIcon,
} from './Icons';
import './Navbar.css';

/**
 * Sidebar navigation (desktop) and responsive top bar drawer (mobile/tablet).
 */
function Navbar({
  activeNav,
  onSelectNav,
  transactionCount,
  onLoadSampleData,
  onClearAllData,
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isConfirmingClear, setIsConfirmingClear] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <DashboardIcon size={18} /> },
    { id: 'transactions', label: 'Transactions', icon: <ListIcon size={18} /> },
    { id: 'income', label: 'Income', icon: <IncomeIcon size={18} /> },
    { id: 'expenses', label: 'Expenses', icon: <ExpenseIcon size={18} /> },
  ];

  const handleNavClick = (navId) => {
    onSelectNav(navId);
    setIsMobileMenuOpen(false);
  };

  const handleConfirmClear = () => {
    onClearAllData();
    setIsConfirmingClear(false);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Mobile / Tablet Top Header */}
      <header className="mobile-navbar">
        <div className="brand-lockup">
          <span className="brand-icon" aria-hidden="true">
            <WalletIcon size={20} />
          </span>
          <div>
            <span className="brand-name">SpendWise</span>
            <span className="brand-tagline">Expense Tracker</span>
          </div>
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <CloseIcon size={20} /> : <MenuIcon size={22} />}
        </button>
      </header>

      {/* Backdrop overlay on mobile when drawer is open */}
      {isMobileMenuOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Primary Sidebar Navigation */}
      <aside className={`sidebar ${isMobileMenuOpen ? 'sidebar--open' : ''}`}>
        <div className="sidebar-header">
          <div className="brand-lockup">
            <span className="brand-icon" aria-hidden="true">
              <WalletIcon size={20} />
            </span>
            <div>
              <h1 className="brand-name">SpendWise</h1>
              <p className="brand-tagline">Personal Finance</p>
            </div>
          </div>
          <button
            type="button"
            className="sidebar-close-btn"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-label="Close navigation menu"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          <p className="nav-section-label">Overview</p>
          <ul className="nav-list">
            {navItems.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className={`nav-link ${isActive ? 'nav-link--active' : ''}`}
                    onClick={() => handleNavClick(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <span className="nav-link-icon">{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* LocalStorage status & quick data utilities */}
        <div className="sidebar-footer">
          <div className="storage-card">
            <div className="storage-card-header">
              <DatabaseIcon size={15} />
              <span>LocalStorage Sync</span>
            </div>
            <p className="storage-card-meta">
              {transactionCount}{' '}
              {transactionCount === 1 ? 'transaction' : 'transactions'} saved
            </p>
          </div>

          <div className="sidebar-actions">
            {transactionCount === 0 ? (
              <button
                type="button"
                className="sidebar-btn sidebar-btn--secondary"
                onClick={() => {
                  onLoadSampleData();
                  setIsMobileMenuOpen(false);
                }}
              >
                Load Sample Data
              </button>
            ) : isConfirmingClear ? (
              <div className="clear-confirm-box">
                <p className="clear-confirm-text">Delete all transactions?</p>
                <div className="clear-confirm-actions">
                  <button
                    type="button"
                    className="sidebar-btn sidebar-btn--danger"
                    onClick={handleConfirmClear}
                  >
                    Confirm
                  </button>
                  <button
                    type="button"
                    className="sidebar-btn sidebar-btn--secondary"
                    onClick={() => setIsConfirmingClear(false)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                className="sidebar-btn sidebar-btn--ghost-danger"
                onClick={() => setIsConfirmingClear(true)}
              >
                Clear All Data
              </button>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}

export default Navbar;
