import React from 'react';
import { useSelector } from 'react-redux';
import {
  selectDisplayCurrency,
  selectConvertedTotalIncome,
  selectConvertedTotalExpense,
  selectConvertedBalance
} from '../../slices/transactionsSlice';
import './Balance.css';

const Balance = () => {
  const displayCurrency = useSelector(selectDisplayCurrency);
  const totalIncome = useSelector(selectConvertedTotalIncome);
  const totalExpense = useSelector(selectConvertedTotalExpense);
  const balance = useSelector(selectConvertedBalance);

  const formatCurrency = (amount, currency) => {
    const locale = currency === 'TRY' ? 'tr-TR' : 'en-US';
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency
    }).format(amount);
  };

  return (
    <div className="balance-container">
      <div className="balance-card balance-total">
        <div className="balance-icon">$</div>
        <div className="balance-info">
          <h3>Total Balance</h3>
          <p className={`balance-amount ${balance >= 0 ? 'positive' : 'negative'}`}>
            {formatCurrency(balance, displayCurrency)}
          </p>
        </div>
      </div>

      <div className="balance-card balance-income">
        <div className="balance-icon">↑</div>
        <div className="balance-info">
          <h3>Total Income</h3>
          <p className="balance-amount">{formatCurrency(totalIncome, displayCurrency)}</p>
        </div>
      </div>

      <div className="balance-card balance-expense">
        <div className="balance-icon">↓</div>
        <div className="balance-info">
          <h3>Total Expense</h3>
          <p className="balance-amount">{formatCurrency(totalExpense, displayCurrency)}</p>
        </div>
      </div>
    </div>
  );
};

export default Balance;
