# 💎 Mini Finance App

A modern, professional finance tracking application built with React, Redux Toolkit, and JSON Server. Features a sleek dark theme and real-time currency conversion.

---

## ✨ Features

- **Multi-Currency Support**: Track transactions in USD and TRY
- **Real-time Currency Conversion**: Automatically convert and display all transactions in your preferred currency
- **Income/Expense Tracking**: Record all your financial transactions with automatic calculations
- **Category Filtering**: Filter transactions by predefined categories
- **Date Range Filtering**: View transactions within specific date ranges
- **Visual Reports**: Interactive charts displaying income/expense distribution
- **Real-time Balance**: View total income, expense, and balance instantly
- **Dark Professional Theme**: Modern, eye-friendly dark UI design
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## 🛠️ Technologies

- **React 18** - Modern React with Hooks
- **Redux Toolkit** - State Management with AsyncThunks and Selectors
- **JSON Server** - Mock REST API Backend
- **Chart.js & React-Chartjs-2** - Interactive Data Visualization
- **Axios** - HTTP Request Handling
- **Exchange Rate API** - Real-time Currency Conversion

## 📦 Setup and Installation

### 1. Create db.json File
On first setup, copy the example database file:
```bash
cp db.example.json db.json
```
or on Windows:
```bash
copy db.example.json db.json
```

**Note:** `db.json` is in `.gitignore` so it won't be pushed to Git. Each user creates their own local database.

### 2. Start JSON Server (Terminal 1)
```bash
npx json-server --watch db.json --port 5000
```

### 3. Start React App (Terminal 2)
```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser

## 📂 Project Structure

```
src/
├── api/
│   ├── transactionsApi.js       # Transaction API services
│   └── currencyApi.js           # Currency conversion API services
├── app/
│   └── store.js                 # Redux store configuration
├── slices/
│   └── transactionsSlice.js     # Redux slice (asyncThunks, selectors, currency conversion)
├── components/
│   └── transactions/
│       ├── TransactionsPage.jsx    # Main page with currency selector
│       ├── Balance.jsx             # Balance cards with conversion
│       ├── Charts.jsx              # Charts with converted data
│       ├── TransactionCard.jsx     # Transaction card with original amount display
│       └── AddTransactionForm.jsx  # Add transaction modal
├── App.jsx
└── index.js
```

## 🎨 Redux Toolkit Implementation

**AsyncThunks:** `fetchTransactions`, `fetchExchangeRates`, `addTransaction`, `deleteTransaction`

**Selectors with Currency Conversion:**
- `selectConvertedFilteredTransactions` - All transactions converted to display currency
- `selectConvertedBalance` - Total balance in selected currency
- `selectConvertedCategoryData` - Category breakdown with conversions

**Actions:** `setDisplayCurrency`, `setFilter`, `clearFilters`

## 🚀 Usage

1. **Add transactions** in USD or TRY
2. **Select display currency** (USD/TRY) to view all amounts converted
3. **Filter** by category and date range
4. **View analytics** with charts and balance cards

## 💱 Currency Features

- Supports USD ($) and TRY (₺)
- Real-time exchange rates (1-hour cache)
- Automatic conversion to selected display currency
- Original amounts shown when currencies differ

---

## 🎯 Key Implementation Details

### Redux Toolkit State Management
This project demonstrates **Redux Toolkit** best practices:
- **AsyncThunks** for asynchronous operations (API calls)
- **Memoized Selectors** for efficient data derivation
- **Currency Conversion Logic** implemented in selectors
- **Normalized State** with computed values

### Currency Conversion System
- Real-time exchange rates from exchangerate-api.com
- Client-side conversion calculations
- 1-hour caching to minimize API requests
- Fallback rates for offline functionality

### Component Architecture
- Functional components with React Hooks
- Redux for global state (transactions, filters, currency)
- Local state for UI interactions (modals, forms)
- Separated concerns (Balance, Charts, Transactions)

