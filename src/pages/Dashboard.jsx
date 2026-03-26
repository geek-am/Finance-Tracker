import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { IoTrendingUpOutline, IoTrendingDownOutline, IoWalletOutline, IoStatsChartOutline, IoArrowForward, IoRefreshOutline } from 'react-icons/io5';
import { useTransactions } from '../hooks/useTransactions';
import { useBudget } from '../hooks/useBudget';
import { SpendingPieChart, MonthlyTrendChart } from '../components/Charts';
import BudgetCard from '../components/BudgetCard';
import TransactionCard from '../components/TransactionCard';
import { formatCurrency } from '../utils/currencyFormatter';

const StatCard = ({ icon: Icon, label, value, iconClass, delay = 0 }) => (
  <motion.div
    className="card stat-card"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay }}
  >
    <div className={`stat-card-icon ${iconClass}`}>
      <Icon />
    </div>
    <div className="stat-card-value">{value}</div>
    <div className="stat-card-label">{label}</div>
  </motion.div>
);

const Dashboard = () => {
  const { transactions, analytics } = useTransactions();
  const budgetData = useBudget();

  const recentTransactions = useMemo(() => {
    return [...transactions]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5);
  }, [transactions]);

  return (
    <div>
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h2>Dashboard</h2>
            <p>Your financial overview at a glance</p>
          </div>
          <Link to="/transactions/new" className="btn btn-primary">
            + Add Transaction
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid stagger-children">
        <StatCard
          icon={IoTrendingUpOutline}
          label="This Month Income"
          value={formatCurrency(analytics.currentMonthIncome)}
          iconClass="income"
          delay={0}
        />
        <StatCard
          icon={IoTrendingDownOutline}
          label="This Month Expenses"
          value={formatCurrency(analytics.currentMonthExpenses)}
          iconClass="expense"
          delay={0.05}
        />
        <StatCard
          icon={IoWalletOutline}
          label="Net Balance"
          value={formatCurrency(analytics.currentMonthNet)}
          iconClass="balance"
          delay={0.1}
        />
        <StatCard
          icon={IoRefreshOutline}
          label="Recurring Expenses"
          value={formatCurrency(analytics.totalRecurring)}
          iconClass="budget"
          delay={0.15}
        />
      </div>

      {/* Charts Row */}
      <div className="charts-grid">
        <motion.div
          className="card chart-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="card-header">
            <div>
              <div className="card-title">Income vs Expenses Trend</div>
              <div className="card-subtitle">Last 6 months</div>
            </div>
          </div>
          <MonthlyTrendChart data={analytics.monthlyTrend} />
        </motion.div>

        <motion.div
          className="card chart-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="card-header">
            <div>
              <div className="card-title">Spending by Category</div>
              <div className="card-subtitle">Current month</div>
            </div>
          </div>
          <SpendingPieChart data={analytics.currentMonthExpensesByCategory} />
        </motion.div>
      </div>

      {/* Budget + Recent Transactions */}
      <div className="dashboard-grid">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
        >
          <div className="card-header" style={{ marginBottom: 16 }}>
            <div className="card-title">Recent Transactions</div>
            <Link to="/transactions" className="btn btn-ghost btn-sm">
              View All <IoArrowForward />
            </Link>
          </div>
          {recentTransactions.length > 0 ? (
            <div className="transaction-list">
              {recentTransactions.map((t, i) => (
                <TransactionCard key={t.id} transaction={t} index={i} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>No transactions yet. Start adding some!</p>
            </div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <BudgetCard budgetData={budgetData} />

          {/* Top Category */}
          {analytics.topCategory && (
            <div className="card" style={{ marginTop: 20, padding: 20 }}>
              <div className="card-title" style={{ marginBottom: 12 }}>Top Spending</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ 
                  width: 48, height: 48, borderRadius: 12, 
                  background: 'linear-gradient(135deg, #FF6B6B22, #FF6B6B08)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 20 
                }}>
                  🔥
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, textTransform: 'capitalize' }}>
                    {analytics.topCategory.name}
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--danger-dark)' }}>
                    {formatCurrency(analytics.topCategory.amount)}
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
