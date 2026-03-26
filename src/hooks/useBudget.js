import { useMemo } from 'react';
import { useFinanceContext } from '../context/FinanceContext';
import { startOfMonth, endOfMonth, isWithinInterval, parseISO } from 'date-fns';

export const useBudget = () => {
  const { transactions, budget, setBudget } = useFinanceContext();

  const budgetData = useMemo(() => {
    const now = new Date();
    const monthStart = startOfMonth(now);
    const monthEnd = endOfMonth(now);

    const currentMonthExpenses = transactions
      .filter(t => {
        if (t.type !== 'expense') return false;
        const date = parseISO(t.date);
        return isWithinInterval(date, { start: monthStart, end: monthEnd });
      })
      .reduce((sum, t) => sum + t.amount, 0);

    const remaining = budget.monthlyBudget - currentMonthExpenses;
    const percentage = budget.monthlyBudget > 0 
      ? Math.min((currentMonthExpenses / budget.monthlyBudget) * 100, 100) 
      : 0;

    const isOverBudget = currentMonthExpenses > budget.monthlyBudget;
    const daysInMonth = endOfMonth(now).getDate();
    const currentDay = now.getDate();
    const dailyBudget = budget.monthlyBudget / daysInMonth;
    const expectedSpending = dailyBudget * currentDay;
    const isAheadOfBudget = currentMonthExpenses > expectedSpending;

    // Category-wise budget breakdown
    const categorySpending = {};
    transactions
      .filter(t => {
        if (t.type !== 'expense') return false;
        const date = parseISO(t.date);
        return isWithinInterval(date, { start: monthStart, end: monthEnd });
      })
      .forEach(t => {
        categorySpending[t.category] = (categorySpending[t.category] || 0) + t.amount;
      });

    return {
      monthlyBudget: budget.monthlyBudget,
      totalSpending: currentMonthExpenses,
      remaining,
      percentage: Math.round(percentage * 10) / 10,
      isOverBudget,
      isAheadOfBudget,
      dailyBudget: Math.round(dailyBudget),
      expectedSpending: Math.round(expectedSpending),
      categorySpending,
      daysRemaining: daysInMonth - currentDay,
    };
  }, [transactions, budget]);

  return {
    ...budgetData,
    setBudget,
  };
};
