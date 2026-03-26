import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { IoSwapHorizontalOutline, IoTrendingUpOutline, IoTrendingDownOutline, IoRefreshOutline } from 'react-icons/io5';
import { useTransactions } from '../hooks/useTransactions';
import { useCurrency } from '../hooks/useCurrency';
import { SpendingPieChart, MonthlyTrendChart, IncomeVsExpenseChart, CategoryBreakdown } from '../components/Charts';
import { formatCurrency } from '../utils/currencyFormatter';
import { getCategoryInfo } from '../utils/categories';
import { format, parseISO } from 'date-fns';

const Analytics = () => {
  const { analytics, transactions } = useTransactions();
  const { rates, loading: ratesLoading, selectedCurrency, setSelectedCurrency, convert, popularCurrencies } = useCurrency();
  const [activeTab, setActiveTab] = useState('overview');

  const savingsRate = analytics.currentMonthIncome > 0
    ? ((analytics.currentMonthNet / analytics.currentMonthIncome) * 100).toFixed(1)
    : 0;

  // Recurring expenses summary
  const recurringByCategory = {};
  analytics.recurringExpenses.forEach(t => {
    recurringByCategory[t.category] = (recurringByCategory[t.category] || 0) + t.amount;
  });

  return (
    <div>
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h2>Analytics</h2>
            <p>Detailed insights into your spending patterns</p>
          </div>
          {/* Currency Converter */}
          <div className="currency-converter">
            <IoSwapHorizontalOutline style={{ color: 'var(--text-tertiary)' }} />
            <select value={selectedCurrency} onChange={(e) => setSelectedCurrency(e.target.value)}>
              {popularCurrencies.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            {ratesLoading && <span style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>Loading rates...</span>}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="tab-buttons" style={{ maxWidth: 500, marginBottom: 24 }}>
        {['overview', 'categories', 'trends', 'recurring'].map(tab => (
          <button
            key={tab}
            className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {/* Key Metrics */}
          <div className="stats-grid" style={{ marginBottom: 24 }}>
            <motion.div className="card stat-card" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0 }}>
              <div className="stat-card-icon income"><IoTrendingUpOutline /></div>
              <div className="stat-card-value">
                {selectedCurrency !== 'INR' && rates
                  ? formatCurrency(convert(analytics.currentMonthIncome, selectedCurrency), selectedCurrency)
                  : formatCurrency(analytics.currentMonthIncome)}
              </div>
              <div className="stat-card-label">Monthly Income</div>
            </motion.div>
            <motion.div className="card stat-card" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
              <div className="stat-card-icon expense"><IoTrendingDownOutline /></div>
              <div className="stat-card-value">
                {selectedCurrency !== 'INR' && rates
                  ? formatCurrency(convert(analytics.currentMonthExpenses, selectedCurrency), selectedCurrency)
                  : formatCurrency(analytics.currentMonthExpenses)}
              </div>
              <div className="stat-card-label">Monthly Expenses</div>
            </motion.div>
            <motion.div className="card stat-card" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <div className="stat-card-icon balance">
                <IoTrendingUpOutline />
              </div>
              <div className="stat-card-value" style={{ color: analytics.currentMonthNet >= 0 ? 'var(--success-dark)' : 'var(--danger-dark)' }}>
                {selectedCurrency !== 'INR' && rates
                  ? formatCurrency(convert(analytics.currentMonthNet, selectedCurrency), selectedCurrency)
                  : formatCurrency(analytics.currentMonthNet)}
              </div>
              <div className="stat-card-label">Net Savings</div>
            </motion.div>
            <motion.div className="card stat-card" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
              <div className="stat-card-icon budget">
                <IoRefreshOutline />
              </div>
              <div className="stat-card-value" style={{ color: savingsRate >= 0 ? 'var(--success-dark)' : 'var(--danger-dark)' }}>
                {savingsRate}%
              </div>
              <div className="stat-card-label">Savings Rate</div>
            </motion.div>
          </div>

          {/* Charts */}
          <div className="charts-grid">
            <div className="card chart-card">
              <div className="card-header">
                <div className="card-title">Income vs Expenses</div>
              </div>
              <IncomeVsExpenseChart data={analytics.monthlyTrend} />
            </div>
            <div className="card chart-card">
              <div className="card-header">
                <div className="card-title">Spending Distribution</div>
              </div>
              <SpendingPieChart data={analytics.currentMonthExpensesByCategory} />
            </div>
          </div>
        </motion.div>
      )}

      {/* Categories Tab */}
      {activeTab === 'categories' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="charts-grid">
            <div className="card chart-card">
              <div className="card-header">
                <div className="card-title">Category Distribution</div>
                <div className="card-subtitle">Current month expenses</div>
              </div>
              <SpendingPieChart data={analytics.currentMonthExpensesByCategory} />
            </div>
            <div className="card" style={{ padding: 24 }}>
              <div className="card-header">
                <div className="card-title">Category Breakdown</div>
              </div>
              <CategoryBreakdown data={analytics.currentMonthExpensesByCategory} total={analytics.currentMonthExpenses} />
            </div>
          </div>

          {/* All time breakdown */}
          <div className="card" style={{ marginTop: 20, padding: 24 }}>
            <div className="card-header">
              <div className="card-title">All-Time Category Spending</div>
            </div>
            <CategoryBreakdown data={analytics.expensesByCategory} total={analytics.totalExpenses} />
          </div>
        </motion.div>
      )}

      {/* Trends Tab */}
      {activeTab === 'trends' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="card chart-card" style={{ marginBottom: 20 }}>
            <div className="card-header">
              <div className="card-title">Monthly Spending Trend</div>
              <div className="card-subtitle">Last 6 months</div>
            </div>
            <MonthlyTrendChart data={analytics.monthlyTrend} />
          </div>
          <div className="card chart-card">
            <div className="card-header">
              <div className="card-title">Income vs Expense Comparison</div>
            </div>
            <IncomeVsExpenseChart data={analytics.monthlyTrend} />
          </div>
        </motion.div>
      )}

      {/* Recurring Tab */}
      {activeTab === 'recurring' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="card" style={{ padding: 24, marginBottom: 20 }}>
            <div className="card-header">
              <div>
                <div className="card-title">Recurring Expenses</div>
                <div className="card-subtitle">{analytics.recurringExpenses.length} recurring transactions</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 24, fontWeight: 700, color: 'var(--danger-dark)' }}>
                  {formatCurrency(analytics.totalRecurring)}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>Total Recurring</div>
              </div>
            </div>

            {analytics.recurringExpenses.length > 0 ? (
              <div className="transaction-list">
                {analytics.recurringExpenses.map(t => {
                  const catInfo = getCategoryInfo(t.category);
                  const CatIcon = catInfo.icon;
                  return (
                    <div key={t.id} className="transaction-card recurring" style={{ cursor: 'default' }}>
                      <div className="transaction-card-icon" style={{ background: `${catInfo.color}18`, color: catInfo.color }}>
                        <CatIcon />
                      </div>
                      <div className="transaction-card-info">
                        <div className="transaction-card-title">
                          {t.title}
                          <span className="recurring-badge">Recurring</span>
                        </div>
                        <div className="transaction-card-meta">
                          <span className="transaction-card-category">{catInfo.label}</span>
                          <span className="transaction-card-date">
                            {format(parseISO(t.date), 'dd MMM yyyy')}
                          </span>
                        </div>
                      </div>
                      <div className="transaction-card-amount expense">
                        {formatCurrency(t.amount)}/mo
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="empty-state">
                <p>No recurring expenses tracked yet</p>
              </div>
            )}
          </div>

          {/* Recurring by Category */}
          {Object.keys(recurringByCategory).length > 0 && (
            <div className="card" style={{ padding: 24 }}>
              <div className="card-header">
                <div className="card-title">Recurring by Category</div>
              </div>
              <CategoryBreakdown data={recurringByCategory} total={analytics.totalRecurring} />
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
};

export default Analytics;
