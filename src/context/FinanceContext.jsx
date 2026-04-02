import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { initialTransactions, userRoles } from '../data/mockData';

const FinanceContext = createContext();

export function FinanceProvider({ children }) {
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [role, setRole] = useState(userRoles.ADMIN);
  const [activeTab, setActiveTab] = useState('Overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(prev => !prev);

  useEffect(() => {
    const fetchMockData = () => {
      setTimeout(() => {
        const saved = localStorage.getItem('finDash_transactions');
        if (saved) {
          try {
            setTransactions(JSON.parse(saved));
          } catch (e) {
            console.error("Local storage parsing failed", e);
            setTransactions(initialTransactions);
          }
        } else {
          setTransactions(initialTransactions);
        }
        setIsLoading(false);
      }, 1000); 
    };

    fetchMockData();
  }, []);

  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('finDash_transactions', JSON.stringify(transactions));
    }
  }, [transactions, isLoading]);

  const addTransaction = (newTx) => {
    if (role !== userRoles.ADMIN) return;
    const tx = { ...newTx, id: `tx-${Date.now()}` };
    setTransactions(prev => [tx, ...prev]);
  };

  const editTransaction = (updatedTx) => {
    if (role !== userRoles.ADMIN) return;
    setTransactions(prev => prev.map(tx => tx.id === updatedTx.id ? updatedTx : tx));
  };

  const deleteTransaction = (id) => {
    if (role !== userRoles.ADMIN) return;
    setTransactions(prev => prev.filter(tx => tx.id !== id));
  };

  const metrics = useMemo(() => {
    return transactions.reduce((acc, curr) => {
      const amount = parseFloat(curr.amount) || 0;
      if (curr.type === 'income') {
        acc.income += amount;
        acc.balance += amount;
      } else {
        acc.expenses += amount;
        acc.balance -= amount;
      }
      return acc;
    }, { balance: 0, income: 0, expenses: 0 });
  }, [transactions]);

  const value = {
    transactions,
    isLoading,
    role,
    setRole,
    activeTab,
    setActiveTab,
    isSidebarOpen,
    setIsSidebarOpen,
    toggleSidebar,
    addTransaction,
    editTransaction,
    deleteTransaction,
    metrics
  };

  return (
    <FinanceContext.Provider value={value}>
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  const context = useContext(FinanceContext);
  if (context === undefined) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
}
