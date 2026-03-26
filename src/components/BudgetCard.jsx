import { motion } from 'framer-motion';
import { formatCurrency } from '../utils/currencyFormatter';

const BudgetCard = ({ budgetData }) => {
  const {
    monthlyBudget,
    totalSpending,
    remaining,
    percentage,
    isOverBudget,
    daysRemaining,
    dailyBudget,
  } = budgetData;

  const getProgressClass = () => {
    if (percentage >= 90) return 'danger';
    if (percentage >= 70) return 'warning';
    return 'safe';
  };

  return (
    <div className="card stat-card">
      <div className="card-header">
        <div>
          <div className="card-title">Monthly Budget</div>
          <div className="card-subtitle">
            {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </div>
        </div>
        <div style={{ 
          fontSize: 12, 
          fontWeight: 600,
          padding: '4px 10px', 
          borderRadius: 20,
          background: isOverBudget ? 'var(--danger-light)' : 'var(--success-light)',
          color: isOverBudget ? 'var(--danger-dark)' : 'var(--success-dark)',
        }}>
          {isOverBudget ? 'Over Budget' : 'On Track'}
        </div>
      </div>

      <div className="budget-progress">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>
            {formatCurrency(totalSpending)} <span style={{ color: 'var(--text-tertiary)', fontWeight: 400 }}>of {formatCurrency(monthlyBudget)}</span>
          </span>
          <span style={{ 
            fontSize: 13, 
            fontWeight: 700,
            color: percentage >= 90 ? 'var(--danger-dark)' : percentage >= 70 ? '#D97706' : 'var(--success-dark)',
          }}>
            {percentage}%
          </span>
        </div>
        <div className="budget-progress-bar">
          <motion.div
            className={`budget-progress-fill ${getProgressClass()}`}
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(percentage, 100)}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
        </div>
      </div>

      <div className="budget-stats" style={{ marginTop: 16 }}>
        <div className="budget-stat">
          <div className="budget-stat-value text-expense">
            {formatCurrency(totalSpending)}
          </div>
          <div className="budget-stat-label">Spent</div>
        </div>
        <div className="budget-stat">
          <div className="budget-stat-value" style={{ color: isOverBudget ? 'var(--danger-dark)' : 'var(--success-dark)' }}>
            {formatCurrency(Math.abs(remaining))}
          </div>
          <div className="budget-stat-label">{isOverBudget ? 'Over' : 'Remaining'}</div>
        </div>
        <div className="budget-stat">
          <div className="budget-stat-value">{daysRemaining}</div>
          <div className="budget-stat-label">Days Left</div>
        </div>
        <div className="budget-stat">
          <div className="budget-stat-value">{formatCurrency(dailyBudget)}</div>
          <div className="budget-stat-label">Daily Budget</div>
        </div>
      </div>
    </div>
  );
};

export default BudgetCard;
