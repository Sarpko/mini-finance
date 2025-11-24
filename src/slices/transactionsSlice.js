import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { transactionsApi } from '../api/transactionsApi';
import { currencyApi } from '../api/currencyApi';

// AsyncThunks
export const fetchExchangeRates = createAsyncThunk(
  'transactions/fetchExchangeRates',
  async (baseCurrency = 'USD') => {
    const rates = await currencyApi.getExchangeRates(baseCurrency);
    return { baseCurrency, rates };
  }
);

// AsyncThunks
export const fetchTransactions = createAsyncThunk(
  'transactions/fetchAll',
  async () => {
    const data = await transactionsApi.getAll();
    return data;
  }
);

export const addTransaction = createAsyncThunk(
  'transactions/add',
  async (transaction) => {
    const data = await transactionsApi.create(transaction);
    return data;
  }
);

export const updateTransaction = createAsyncThunk(
  'transactions/update',
  async ({ id, transaction }) => {
    const data = await transactionsApi.update(id, transaction);
    return data;
  }
);

export const deleteTransaction = createAsyncThunk(
  'transactions/delete',
  async (id) => {
    await transactionsApi.delete(id);
    return id;
  }
);

// Initial State
const initialState = {
  transactions: [],
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
  displayCurrency: 'USD', // User's preferred display currency
  exchangeRates: null, // Exchange rates for currency conversion
  ratesStatus: 'idle',
  filters: {
    category: 'all',
    startDate: null,
    endDate: null,
  }
};

// Slice
const transactionsSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {
    setFilter: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: (state) => {
      state.filters = {
        category: 'all',
        startDate: null,
        endDate: null,
      };
    },
    setDisplayCurrency: (state, action) => {
      state.displayCurrency = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Transactions
      .addCase(fetchTransactions.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchTransactions.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.transactions = action.payload;
      })
      .addCase(fetchTransactions.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      // Add Transaction
      .addCase(addTransaction.fulfilled, (state, action) => {
        state.transactions.push(action.payload);
      })
      // Update Transaction
      .addCase(updateTransaction.fulfilled, (state, action) => {
        const index = state.transactions.findIndex(t => t.id === action.payload.id);
        if (index !== -1) {
          state.transactions[index] = action.payload;
        }
      })
      // Delete Transaction
      .addCase(deleteTransaction.fulfilled, (state, action) => {
        state.transactions = state.transactions.filter(t => t.id !== action.payload);
      })
      // Fetch Exchange Rates
      .addCase(fetchExchangeRates.pending, (state) => {
        state.ratesStatus = 'loading';
      })
      .addCase(fetchExchangeRates.fulfilled, (state, action) => {
        state.ratesStatus = 'succeeded';
        state.exchangeRates = action.payload.rates;
      })
      .addCase(fetchExchangeRates.rejected, (state) => {
        state.ratesStatus = 'failed';
      });
  }
});

// Actions
export const { setFilter, clearFilters, setDisplayCurrency } = transactionsSlice.actions;

// Selectors
export const selectAllTransactions = (state) => state.transactions.transactions;
export const selectTransactionsStatus = (state) => state.transactions.status;
export const selectFilters = (state) => state.transactions.filters;
export const selectDisplayCurrency = (state) => state.transactions.displayCurrency;
export const selectExchangeRates = (state) => state.transactions.exchangeRates;
export const selectRatesStatus = (state) => state.transactions.ratesStatus;

// Helper function to convert amount to display currency
const convertToDisplayCurrency = (amount, fromCurrency, displayCurrency, exchangeRates) => {
  if (!exchangeRates || fromCurrency === displayCurrency) {
    return amount;
  }

  // Convert to USD first (base currency)
  const amountInUSD = fromCurrency === 'USD' ? amount : amount / exchangeRates[fromCurrency];

  // Convert from USD to display currency
  const convertedAmount = displayCurrency === 'USD' ? amountInUSD : amountInUSD * exchangeRates[displayCurrency];

  return convertedAmount;
};

// Get transactions by currency
export const selectTransactionsByCurrency = (currency) => (state) => {
  const transactions = state.transactions.transactions;
  return transactions.filter(t => t.currency === currency);
};

export const selectFilteredTransactions = (state) => {
  const transactions = state.transactions.transactions;
  const { category, startDate, endDate } = state.transactions.filters;

  return transactions.filter(transaction => {
    if (category !== 'all' && transaction.category !== category) {
      return false;
    }

    if (startDate && new Date(transaction.date) < new Date(startDate)) {
      return false;
    }
    if (endDate && new Date(transaction.date) > new Date(endDate)) {
      return false;
    }

    return true;
  });
};

// Currency-specific filtered transactions
export const selectFilteredTransactionsByCurrency = (currency) => (state) => {
  const filtered = selectFilteredTransactions(state);
  return filtered.filter(t => t.currency === currency);
};

// Currency-specific calculations
export const selectTotalIncomeByCurrency = (currency) => (state) => {
  return selectFilteredTransactionsByCurrency(currency)(state)
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + parseFloat(t.amount), 0);
};

export const selectTotalExpenseByCurrency = (currency) => (state) => {
  return selectFilteredTransactionsByCurrency(currency)(state)
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + parseFloat(t.amount), 0);
};

export const selectBalanceByCurrency = (currency) => (state) => {
  return selectTotalIncomeByCurrency(currency)(state) - selectTotalExpenseByCurrency(currency)(state);
};

// Legacy selectors (keeping for backward compatibility - will show all currencies combined)
export const selectTotalIncome = (state) => {
  return selectFilteredTransactions(state)
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + parseFloat(t.amount), 0);
};

export const selectTotalExpense = (state) => {
  return selectFilteredTransactions(state)
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + parseFloat(t.amount), 0);
};

export const selectBalance = (state) => {
  return selectTotalIncome(state) - selectTotalExpense(state);
};

export const selectCategoryData = (state) => {
  const transactions = selectFilteredTransactions(state);
  const categoryTotals = {};

  transactions.forEach(transaction => {
    if (!categoryTotals[transaction.category]) {
      categoryTotals[transaction.category] = {
        income: 0,
        expense: 0
      };
    }

    if (transaction.type === 'income') {
      categoryTotals[transaction.category].income += parseFloat(transaction.amount);
    } else {
      categoryTotals[transaction.category].expense += parseFloat(transaction.amount);
    }
  });

  return categoryTotals;
};

// Currency-specific category data
export const selectCategoryDataByCurrency = (currency) => (state) => {
  const transactions = selectFilteredTransactionsByCurrency(currency)(state);
  const categoryTotals = {};

  transactions.forEach(transaction => {
    if (!categoryTotals[transaction.category]) {
      categoryTotals[transaction.category] = {
        income: 0,
        expense: 0
      };
    }

    if (transaction.type === 'income') {
      categoryTotals[transaction.category].income += parseFloat(transaction.amount);
    } else {
      categoryTotals[transaction.category].expense += parseFloat(transaction.amount);
    }
  });

  return categoryTotals;
};

// Get all available currencies
export const selectAvailableCurrencies = (state) => {
  const transactions = state.transactions.transactions;
  const currencies = new Set(transactions.map(t => t.currency).filter(Boolean));
  return Array.from(currencies).sort();
};

// NEW: Selectors with currency conversion
export const selectConvertedFilteredTransactions = (state) => {
  const filtered = selectFilteredTransactions(state);
  const displayCurrency = selectDisplayCurrency(state);
  const exchangeRates = selectExchangeRates(state);

  return filtered.map(transaction => ({
    ...transaction,
    originalAmount: transaction.amount,
    originalCurrency: transaction.currency,
    convertedAmount: convertToDisplayCurrency(
      parseFloat(transaction.amount),
      transaction.currency,
      displayCurrency,
      exchangeRates
    ),
    displayCurrency
  }));
};

export const selectConvertedTotalIncome = (state) => {
  const transactions = selectConvertedFilteredTransactions(state);
  return transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.convertedAmount, 0);
};

export const selectConvertedTotalExpense = (state) => {
  const transactions = selectConvertedFilteredTransactions(state);
  return transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.convertedAmount, 0);
};

export const selectConvertedBalance = (state) => {
  return selectConvertedTotalIncome(state) - selectConvertedTotalExpense(state);
};

export const selectConvertedCategoryData = (state) => {
  const transactions = selectConvertedFilteredTransactions(state);
  const categoryTotals = {};

  transactions.forEach(transaction => {
    if (!categoryTotals[transaction.category]) {
      categoryTotals[transaction.category] = {
        income: 0,
        expense: 0
      };
    }

    if (transaction.type === 'income') {
      categoryTotals[transaction.category].income += transaction.convertedAmount;
    } else {
      categoryTotals[transaction.category].expense += transaction.convertedAmount;
    }
  });

  return categoryTotals;
};

export default transactionsSlice.reducer;
