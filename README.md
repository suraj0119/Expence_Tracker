# SpendWise — Personal Expense Tracker

A clean, responsive Personal Expense Tracker built with **React.js (Vite)**, **JavaScript (ES6+)**, **plain CSS3**, and **Browser LocalStorage**.

## Features

- **Add, Edit & Delete Transactions**: Record Income or Expense entries with Title, Amount, Type, Category, and Date, full inline form validation, edit mode, and inline delete confirmation.
- **Dashboard Summary Cards**: Real-time calculation of **Available Balance**, **Total Income**, and **Total Expenses**.
- **Category & Type Filtering**: Filter transactions by type (`All`, `Income`, `Expense`) and by category, with a quick reset action.
- **Expense Category Breakdown**: Visual percentage breakdown of top spending categories built with plain CSS.
- **LocalStorage Persistence**: Automatically saves and loads transactions from `localStorage` so data persists across page refreshes.
- **Responsive Layout**: Sidebar navigation on desktop and slide-out mobile drawer + stacked transaction cards on smaller screens.

## Project Structure

```text
expense-tracker/
├── index.html
├── package.json
└── src/
    ├── App.jsx                  # Root state, filters, and LocalStorage sync
    ├── App.css
    ├── index.css                # Global CSS variables and base reset
    ├── main.jsx
    ├── utils/
    │   ├── constants.js         # Categories, formatting, sample data helpers
    │   └── storage.js           # Safe LocalStorage read/write helpers
    └── components/
        ├── CategoryFilter.jsx   # Type and category filter controls
        ├── CategoryFilter.css
        ├── Dashboard.jsx        # Summary cards, form, breakdown, and list
        ├── Dashboard.css
        ├── Icons.jsx            # Lightweight inline SVG icons
        ├── Navbar.jsx           # Sidebar navigation & responsive mobile bar
        ├── Navbar.css
        ├── SummaryCard.jsx      # Reusable Balance / Income / Expense card
        ├── SummaryCard.css
        ├── TransactionForm.jsx  # Controlled Add/Edit form with validation
        ├── TransactionForm.css
        ├── TransactionItem.jsx  # Row item with Edit & confirmed Delete
        ├── TransactionItem.css
        ├── TransactionList.jsx  # Transaction table & empty states
        └── TransactionList.css
```

## Getting Started

```bash
cd expense-tracker
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).
