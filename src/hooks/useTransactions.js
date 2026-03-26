import { useMemo, useState, useCallback } from 'react';
import { useFinanceContext } from '../context/FinanceContext';
import { startOfMonth, endOfMonth, isWithinInterval, parseISO, compareDesc, compareAsc } from 'date-fns';

export const useTransactions = () => {
  const { transactions, addTransaction, updateTransaction, deleteTransaction } = useFinanceContext();
  
  const [filters, setFilters] = useState({
    search: '',
    category: 'all',
    type: 'all',
    dateFrom: '',
    dateTo: '',
    sort: 'date-desc',
  });

  const updateFilter = useCallback((key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters({
      search: '',
      category: 'all',
      type: 'all',
      dateFrom: '',
      dateTo: '',
      sort: 'date-desc',
    });
  }, []);

  const filteredTransactions = useMemo(() => {
    let result = [...transactions];

    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(t =>
        t.title.toLowerCase().includes(searchLower) ||
        (t.notes && t.notes.toLowerCase().includes(searchLower))
      );
    }

    // Category filter
    if (filters.category !== 'all') {
      result = result.filter(t => t.category === filters.category);
    }

    // Type filter
    if (filters.type !== 'all') {
      result = result.filter(t => t.type === filters.type);
    }

    // Date range filter
    if (filters.dateFrom) {
      result = result.filter(t => t.date >= filters.dateFrom);
    }
    if (filters.dateTo) {
      result = result.filter(t => t.date <= filters.dateTo);
    }

    // Sorting
    switch (filters.sort) {
      case 'date-desc':
        result.sort((a, b) => compareDesc(parseISO(a.date), parseISO(b.date)));
        break;
      case 'date-asc':
        result.sort((a, b) => compareAsc(parseISO(a.date), parseISO(b.date)));
        break;
      case 'amount-desc':
        result.sort((a, b) => b.amount - a.amount);
        break;
      case 'amount-asc':
        result.sort((a, b) => a.amount - b.amount);
        break;
      case 'category':
        result.sort((a, b) => a.category.localeCompare(b.category));
        break;
      default:
        break;
    }

    return result;
  }, [transactions, filters]);

  // Current month transactions
  const currentMonthTransactions = useMemo(() => {
    const now = new Date();
    const monthStart = startOfMonth(now);
    const monthEnd = endOfMonth(now);
    return transactions.filter(t => {
      const date = parseISO(t.date);
      return isWithinInterval(date, { start: monthStart, end: monthEnd });
    });
  }, [transactions]);

  // Analytics
  const analytics = useMemo(() => {
    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const currentMonthIncome = currentMonthTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const currentMonthExpenses = currentMonthTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    // Spending by category
    const expensesByCategory = {};
    transactions.filter(t => t.type === 'expense').forEach(t => {
      expensesByCategory[t.category] = (expensesByCategory[t.category] || 0) + t.amount;
    });

    const currentMonthExpensesByCategory = {};
    currentMonthTransactions.filter(t => t.type === 'expense').forEach(t => {
      currentMonthExpensesByCategory[t.category] = (currentMonthExpensesByCategory[t.category] || 0) + t.amount;
    });

    // Top category
    const topCategory = Object.entries(currentMonthExpensesByCategory)
      .sort(([, a], [, b]) => b - a)[0];

    // Monthly trend (last 6 months)
    const monthlyTrend = [];
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
      const monthDate = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const mStart = startOfMonth(monthDate);
      const mEnd = endOfMonth(monthDate);
      const monthTransactions = transactions.filter(t => {
        const date = parseISO(t.date);
        return isWithinInterval(date, { start: mStart, end: mEnd });
      });
      const income = monthTransactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
      const expenses = monthTransactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);
      
      monthlyTrend.push({
        month: monthDate.toLocaleDateString('en-US', { month: 'short' }),
        income,
        expenses,
        net: income - expenses,
      });
    }

    // Recurring expenses
    const recurringExpenses = transactions.filter(t => t.recurring && t.type === 'expense');
    const totalRecurring = recurringExpenses.reduce((sum, t) => sum + t.amount, 0);

    return {
      totalIncome,
      totalExpenses,
      netBalance: totalIncome - totalExpenses,
      currentMonthIncome,
      currentMonthExpenses,
      currentMonthNet: currentMonthIncome - currentMonthExpenses,
      expensesByCategory,
      currentMonthExpensesByCategory,
      topCategory: topCategory ? { name: topCategory[0], amount: topCategory[1] } : null,
      monthlyTrend,
      recurringExpenses,
      totalRecurring,
    };
  }, [transactions, currentMonthTransactions]);

  return {
    transactions,
    filteredTransactions,
    currentMonthTransactions,
    analytics,
    filters,
    updateFilter,
    resetFilters,
    addTransaction,
    updateTransaction,
    deleteTransaction,
  };
};
