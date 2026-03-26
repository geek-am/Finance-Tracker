import { useState } from 'react';
import { motion } from 'framer-motion';
import { IoWalletOutline, IoTrendingDownOutline, IoCalendarOutline, IoCheckmarkCircle, IoWarning } from 'react-icons/io5';
import { useBudget } from '../hooks/useBudget';
import { useTransactions } from '../hooks/useTransactions';
import { CategoryBreakdown } from '../components/Charts';
import { formatCurrency } from '../utils/currencyFormatter';
import { getCategoryInfo } from '../utils/categories';

const Budget = () => {
  const budgetData = useBudget();
  const { analytics } = useTransactions();
  const [newBudget, setNewBudget] = useState(budgetData.monthlyBudget);
  const [isEditing, setIsEditing] = useState(false);

  const handleSaveBudget = () => {
    if (newBudget > 0) {
      budgetData.setBudget(newBudget);
      setIsEditing(false);
    }
  };

  const getStatusColor = () => {
    if (budgetData.percentage >= 90) return 'var(--danger-dark)';
    if (budgetData.percentage >= 70) return '#D97706';
    return 'var(--success-dark)';
  };

  const getProgressClass = () => {
    if (budgetData.percentage >= 90) return 'danger';
    if (budgetData.percentage >= 70) return 'warning';
    return 'safe';
  };

  // Category data sorted by amount
  const categoryItems = Object.entries(budgetData.categorySpending)
    .map(([cat, amount]) => ({ ...getCategoryInfo(cat), amount }))
    .sort((a, b) => b.amount - a.amount);

  return (
    <div>
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h2>Budget</h2>
            <p>Track your monthly spending against your budget</p>
          </div>
        </div>
      </div>

      {/* Budget Setting Card */}
      <motion.div
        className="card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ marginBottom: 24 }}
      >
        <div className="card-header">
          <div>
            <div className="card-title">Monthly Budget</div>
            <div className="card-subtitle">
              {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{
              padding: '4px 12px',
              borderRadius: 20,
              fontSize: 12,
              fontWeight: 600,
              background: budgetData.isOverBudget ? 'var(--danger-light)' : 'var(--success-light)',
              color: budgetData.isOverBudget ? 'var(--danger-dark)' : 'var(--success-dark)',
              display: 'flex',
              alignItems: 'center',
              gap: 4,
            }}>
              {budgetData.isOverBudget ? <IoWarning /> : <IoCheckmarkCircle />}
              {budgetData.isOverBudget ? 'Over Budget' : 'On Track'}
            </span>
          </div>
        </div>

        {/* Budget Input */}
        <div style={{ marginBottom: 24 }}>
          {isEditing ? (
            <div className="budget-input-section">
              <input
                type="number"
                className="form-input"
                value={newBudget}
                onChange={(e) => setNewBudget(Number(e.target.value))}
                placeholder="Enter monthly budget"
                style={{ maxWidth: 200 }}
              />
              <button className="btn btn-primary btn-sm" onClick={handleSaveBudget}>Save</button>
              <button className="btn btn-secondary btn-sm" onClick={() => setIsEditing(false)}>Cancel</button>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
              <span style={{ fontSize: 36, fontWeight: 800, color: 'var(--accent)', letterSpacing: -1 }}>
                {formatCurrency(budgetData.monthlyBudget)}
              </span>
              <button className="btn btn-ghost btn-sm" onClick={() => { setNewBudget(budgetData.monthlyBudget); setIsEditing(true); }}>
                Edit
              </button>
            </div>
          )}
        </div>

        {/* Progress */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: 14, fontWeight: 600 }}>
              {formatCurrency(budgetData.totalSpending)} spent
            </span>
            <span style={{ fontSize: 14, fontWeight: 700, color: getStatusColor() }}>
              {budgetData.percentage}%
            </span>
          </div>
          <div className="budget-progress-bar" style={{ height: 14 }}>
            <motion.div
              className={`budget-progress-fill ${getProgressClass()}`}
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(budgetData.percentage, 100)}%` }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
            />
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginBottom: 24 }}>
        <motion.div className="card stat-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <div className="stat-card-icon expense"><IoTrendingDownOutline /></div>
          <div className="stat-card-value">{formatCurrency(budgetData.totalSpending)}</div>
          <div className="stat-card-label">Total Spent</div>
        </motion.div>
        <motion.div className="card stat-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <div className="stat-card-icon balance"><IoWalletOutline /></div>
          <div className="stat-card-value" style={{ color: budgetData.isOverBudget ? 'var(--danger-dark)' : 'var(--success-dark)' }}>
            {formatCurrency(Math.abs(budgetData.remaining))}
          </div>
          <div className="stat-card-label">{budgetData.isOverBudget ? 'Over Budget' : 'Remaining'}</div>
        </motion.div>
        <motion.div className="card stat-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <div className="stat-card-icon budget"><IoCalendarOutline /></div>
          <div className="stat-card-value">{formatCurrency(budgetData.dailyBudget)}</div>
          <div className="stat-card-label">Daily Budget ({budgetData.daysRemaining} days left)</div>
        </motion.div>
      </div>

      {/* Category Breakdown */}
      <motion.div
        className="card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
      >
        <div className="card-header">
          <div className="card-title">Spending by Category</div>
        </div>
        <CategoryBreakdown data={budgetData.categorySpending} total={budgetData.totalSpending} />
      </motion.div>
    </div>
  );
};

export default Budget;
