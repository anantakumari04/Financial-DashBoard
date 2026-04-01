import React, { createContext, useContext, useState, useCallback } from 'react';
import { mockTransactions, rolePermissions } from '../data/mockData';

// Create the context
const FinanceContext = createContext();

// Provider component
export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(mockTransactions);
  const [userRole, setUserRole] = useState('viewer');
  const [filters, setFilters] = useState({
    searchTerm: '',
    category: 'All',
    type: 'All', // 'All', 'income', 'expense'
    sortBy: 'date', // 'date', 'amount'
    sortOrder: 'desc', // 'asc', 'desc'
  });

  // Get filtered transactions
  const getFilteredTransactions = useCallback(() => {
    let filtered = [...transactions];

    // Search filter
    if (filters.searchTerm) {
      filtered = filtered.filter((t) =>
        t.description.toLowerCase().includes(filters.searchTerm.toLowerCase())
      );
    }

    // Category filter
    if (filters.category !== 'All') {
      filtered = filtered.filter((t) => t.category === filters.category);
    }

    // Type filter
    if (filters.type !== 'All') {
      filtered = filtered.filter((t) => t.type === filters.type);
    }

    // Sorting
    filtered.sort((a, b) => {
      let compareValue = 0;
      if (filters.sortBy === 'date') {
        compareValue = new Date(a.date) - new Date(b.date);
      } else if (filters.sortBy === 'amount') {
        compareValue = a.amount - b.amount;
      }

      return filters.sortOrder === 'desc' ? -compareValue : compareValue;
    });

    return filtered;
  }, [transactions, filters]);

  // Add transaction
  const addTransaction = useCallback(
    (transaction) => {
      if (!rolePermissions[userRole].canAdd) {
        throw new Error('You do not have permission to add transactions');
      }
      const newTransaction = {
        ...transaction,
        id: Math.max(...transactions.map((t) => t.id), 0) + 1,
      };
      setTransactions([...transactions, newTransaction]);
      return newTransaction;
    },
    [transactions, userRole]
  );

  // Edit transaction
  const editTransaction = useCallback(
    (id, updatedData) => {
      if (!rolePermissions[userRole].canEdit) {
        throw new Error('You do not have permission to edit transactions');
      }
      const updated = transactions.map((t) =>
        t.id === id ? { ...t, ...updatedData } : t
      );
      setTransactions(updated);
    },
    [transactions, userRole]
  );

  // Delete transaction
  const deleteTransaction = useCallback(
    (id) => {
      if (!rolePermissions[userRole].canDelete) {
        throw new Error('You do not have permission to delete transactions');
      }
      setTransactions(transactions.filter((t) => t.id !== id));
    },
    [transactions, userRole]
  );

  // Update filters
  const updateFilters = useCallback((newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  }, []);

  // Reset filters
  const resetFilters = useCallback(() => {
    setFilters({
      searchTerm: '',
      category: 'All',
      type: 'All',
      sortBy: 'date',
      sortOrder: 'desc',
    });
  }, []);

  // Change user role
  const changeUserRole = useCallback((role) => {
    if (Object.keys(rolePermissions).includes(role)) {
      setUserRole(role);
    }
  }, []);

  // Get summary data
  const getSummaryData = useCallback(() => {
    const validTransactions = transactions;
    const income = validTransactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const expenses = validTransactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    const balance = income - expenses;

    return {
      totalBalance: balance,
      totalIncome: income,
      totalExpenses: expenses,
    };
  }, [transactions]);

  // Get categories list
  const getCategories = useCallback(() => {
    const categories = new Set(transactions.map((t) => t.category));
    return ['All', ...Array.from(categories)];
  }, [transactions]);

  // Get insights
  const getInsights = useCallback(() => {
    const expenses = transactions.filter((t) => t.type === 'expense');
    const categorySpending = {};

    expenses.forEach((t) => {
      categorySpending[t.category] = (categorySpending[t.category] || 0) + t.amount;
    });

    // Find highest spending category
    const highestCategory = Object.keys(categorySpending).reduce(
      (a, b) => (categorySpending[a] > categorySpending[b] ? a : b),
      ''
    );

    // Calculate average daily spending
    const totalDays = 30;
    const averageDailyExpenses = expenses.reduce((sum, t) => sum + t.amount, 0) / totalDays;

    return {
      highestSpendingCategory: highestCategory,
      highestSpendingAmount: categorySpending[highestCategory],
      averageDailyExpenses: averageDailyExpenses.toFixed(2),
      totalTransactions: transactions.length,
      expenseCount: expenses.length,
      incomeCount: transactions.filter((t) => t.type === 'income').length,
    };
  }, [transactions]);

  const value = {
    // State
    transactions: getFilteredTransactions(),
    allTransactions: transactions,
    userRole,
    filters,

    // Actions
    addTransaction,
    editTransaction,
    deleteTransaction,
    updateFilters,
    resetFilters,
    changeUserRole,

    // Getters
    getSummaryData,
    getCategories,
    getInsights,
    rolePermissions: rolePermissions[userRole],
  };

  return (
    <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>
  );
};

// Custom hook to use finance context
export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within FinanceProvider');
  }
  return context;
};
