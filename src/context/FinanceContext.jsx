import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { toast } from 'react-toastify';
import { generateSampleTransactions } from '../utils/sampleData';

const FinanceContext = createContext();

const STORAGE_KEYS = {
  TRANSACTIONS: 'finance_transactions',
  BUDGET: 'finance_budget',
};

const loadFromStorage = (key, fallback) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch {
    return fallback;
  }
};

const saveToStorage = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error('Failed to save to localStorage:', error);
  }
};

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    const stored = loadFromStorage(STORAGE_KEYS.TRANSACTIONS, null);
    if (stored && stored.length > 0) return stored;
    const sample = generateSampleTransactions();
    saveToStorage(STORAGE_KEYS.TRANSACTIONS, sample);
    return sample;
  });

  const [budget, setBudgetState] = useState(() => {
    return loadFromStorage(STORAGE_KEYS.BUDGET, { monthlyBudget: 50000 });
  });

  const [isLoading, setIsLoading] = useState(false);

  // Persist on change
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.TRANSACTIONS, transactions);
  }, [transactions]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.BUDGET, budget);
  }, [budget]);

  const addTransaction = useCallback((transaction) => {
    const newTransaction = {
      ...transaction,
      id: uuidv4(),
    };
    setTransactions(prev => [newTransaction, ...prev]);
    toast.success(`${transaction.type === 'income' ? 'Income' : 'Expense'} added successfully!`);
    return newTransaction;
  }, []);

  const updateTransaction = useCallback((id, updates) => {
    setTransactions(prev =>
      prev.map(t => (t.id === id ? { ...t, ...updates } : t))
    );
    toast.success('Transaction updated successfully!');
  }, []);

  const deleteTransaction = useCallback((id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
    toast.success('Transaction deleted successfully!');
  }, []);

  const setBudget = useCallback((monthlyBudget) => {
    setBudgetState({ monthlyBudget: Number(monthlyBudget) });
    toast.success('Budget updated successfully!');
  }, []);

  const value = {
    transactions,
    budget,
    isLoading,
    setIsLoading,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    setBudget,
  };

  return (
    <FinanceContext.Provider value={value}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinanceContext = () => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinanceContext must be used within FinanceProvider');
  }
  return context;
};

export default FinanceContext;
