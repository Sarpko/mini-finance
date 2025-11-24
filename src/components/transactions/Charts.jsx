import { useSelector } from 'react-redux';
import { Chart as ChartJS, ArcElement, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';
import {
  selectDisplayCurrency,
  selectConvertedCategoryData,
  selectConvertedTotalIncome,
  selectConvertedTotalExpense
} from '../../slices/transactionsSlice';
import './Charts.css';

ChartJS.register(ArcElement, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const Charts = () => {
  const displayCurrency = useSelector(selectDisplayCurrency);
  const categoryData = useSelector(selectConvertedCategoryData);
  const totalIncome = useSelector(selectConvertedTotalIncome);
  const totalExpense = useSelector(selectConvertedTotalExpense);

  const getCurrencyLabel = (currency) => {
    return currency === 'TRY' ? 'TRY (₺)' : 'USD ($)';
  };

  const currencyLabel = getCurrencyLabel(displayCurrency);

  // Pie Chart Data - Income vs Expense
  const pieData = {
    labels: ['Income', 'Expense'],
    datasets: [
      {
        label: 'Amount',
        data: [totalIncome, totalExpense],
        backgroundColor: [
          'rgba(16, 185, 129, 0.8)',
          'rgba(239, 68, 68, 0.8)',
        ],
        borderColor: [
          'rgba(16, 185, 129, 1)',
          'rgba(239, 68, 68, 1)',
        ],
        borderWidth: 2,
      },
    ],
  };

  // Bar Chart Data - By category
  const categories = Object.keys(categoryData);
  const incomeByCategory = categories.map(cat => categoryData[cat].income);
  const expenseByCategory = categories.map(cat => categoryData[cat].expense);

  const barData = {
    labels: categories.length > 0 ? categories : ['No data yet'],
    datasets: [
      {
        label: 'Income',
        data: incomeByCategory.length > 0 ? incomeByCategory : [0],
        backgroundColor: 'rgba(16, 185, 129, 0.8)',
        borderColor: 'rgba(16, 185, 129, 1)',
        borderWidth: 1,
      },
      {
        label: 'Expense',
        data: expenseByCategory.length > 0 ? expenseByCategory : [0],
        backgroundColor: 'rgba(239, 68, 68, 0.8)',
        borderColor: 'rgba(239, 68, 68, 1)',
        borderWidth: 1,
      },
    ],
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#f1f5f9',
          font: {
            size: 13,
            weight: '500',
            family: "'Inter', sans-serif"
          },
          padding: 15
        }
      },
      title: {
        display: true,
        text: `${currencyLabel} - Income vs Expense`,
        color: '#f1f5f9',
        font: {
          size: 17,
          weight: 'bold',
          family: "'Inter', sans-serif"
        },
        padding: {
          top: 10,
          bottom: 20
        }
      },
    },
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#f1f5f9',
          font: {
            size: 13,
            weight: '500',
            family: "'Inter', sans-serif"
          },
          padding: 15
        }
      },
      title: {
        display: true,
        text: `${currencyLabel} - Breakdown by Category`,
        color: '#f1f5f9',
        font: {
          size: 17,
          weight: 'bold',
          family: "'Inter', sans-serif"
        },
        padding: {
          top: 10,
          bottom: 20
        }
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          color: '#cbd5e1',
          font: {
            size: 12,
            weight: '500'
          }
        },
        grid: {
          color: 'rgba(148, 163, 184, 0.2)'
        }
      },
      x: {
        ticks: {
          color: '#cbd5e1',
          font: {
            size: 12,
            weight: '500'
          }
        },
        grid: {
          display: false
        }
      }
    },
  };

  // If no data, show empty state
  if (Object.keys(categoryData).length === 0) {
    return (
      <div className="charts-container">
        <div className="empty-state">
          <p>No data available for charts</p>
        </div>
      </div>
    );
  }

  return (
    <div className="charts-container">
      <div className="chart-card">
        <Pie data={pieData} options={pieOptions} />
      </div>
      <div className="chart-card">
        <Bar data={barData} options={barOptions} />
      </div>
    </div>
  );
};

export default Charts;
