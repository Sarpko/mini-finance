import { useDispatch } from 'react-redux';
import { deleteTransaction } from '../../slices/transactionsSlice';
import './TransactionCard.css';

const TransactionCard = ({ transaction }) => {
  const dispatch = useDispatch();

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      console.log('Deleting transaction with id:', transaction.id);
      try {
        await dispatch(deleteTransaction(transaction.id)).unwrap();
        console.log('Transaction deleted successfully');
      } catch (error) {
        console.error('Failed to delete transaction:', error);
        alert('Failed to delete transaction. Please check if JSON Server is running.');
      }
    }
  };

  const formatCurrency = (amount, currency) => {
    const locale = currency === 'TRY' ? 'tr-TR' : 'en-US';
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency || 'USD'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getCategoryIcon = (category) => {
    const icons = {
      // English categories
      'Salary': '$',
      'Freelance': '◆',
      'Investment': '↗',
      'Groceries': '●',
      'Bills': '■',
      'Transportation': '▸',
      'Entertainment': '♦',
      'Health': '+',
      'Education': '▣',
      'Other': '○',
    };
    return icons[category] || '○';
  };

  // Use converted amount if available, otherwise use original amount
  const displayAmount = transaction.convertedAmount || transaction.amount;
  const displayCurrency = transaction.displayCurrency || transaction.currency;
  const showOriginal = transaction.convertedAmount && transaction.originalCurrency !== transaction.displayCurrency;

  return (
    <div className={`transaction-card ${transaction.type}`}>
      <div className="transaction-icon">
        {getCategoryIcon(transaction.category)}
      </div>
      <div className="transaction-details">
        <h4 className="transaction-title">{transaction.title}</h4>
        <div className="transaction-meta">
          <span className="transaction-category">{transaction.category}</span>
          <span className="transaction-date">{formatDate(transaction.date)}</span>
          {showOriginal && (
            <span className="original-amount" style={{
              fontSize: '0.8rem',
              color: '#64748b',
              fontStyle: 'italic'
            }}>
              ({formatCurrency(transaction.originalAmount, transaction.originalCurrency)})
            </span>
          )}
        </div>
      </div>
      <div className="transaction-amount-section">
        <p className={`transaction-amount ${transaction.type}`}>
          {transaction.type === 'income' ? '+' : '-'}{formatCurrency(displayAmount, displayCurrency)}
        </p>
        <button className="delete-btn" onClick={handleDelete} title="Delete">
          ×
        </button>
      </div>
    </div>
  );
};

export default TransactionCard;
