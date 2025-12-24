"use client";

import { useState, useEffect, useCallback } from 'react';
import type { FinanceData, Expense } from '@/types/dompetku';

const STORE_KEY = 'dompetku-v1';

const getInitialState = (): FinanceData => ({
  salary: 0,
  fixedExpenses: [],
  variableExpenses: [],
});

export function useDompetKuStore() {
  const [data, setData] = useState<FinanceData>(getInitialState());
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // This effect runs only on the client side
    try {
      const storedData = window.localStorage.getItem(STORE_KEY);
      if (storedData) {
        setData(JSON.parse(storedData));
      }
    } catch (error) {
      console.error("Failed to load data from local storage", error);
      setData(getInitialState());
    } finally {
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (isLoaded) {
      try {
        window.localStorage.setItem(STORE_KEY, JSON.stringify(data));
      } catch (error) {
        console.error("Failed to save data to local storage", error);
      }
    }
  }, [data, isLoaded]);

  const setSalary = useCallback((salary: number) => {
    setData(prevData => ({ ...prevData, salary: salary >= 0 ? salary : 0 }));
  }, []);

  const addExpense = useCallback((type: 'fixed' | 'variable', expense: Omit<Expense, 'id'>) => {
    setData(prevData => {
      const newExpense = { ...expense, id: `${new Date().toISOString()}-${Math.random()}` };
      const updatedExpenses = type === 'fixed' 
        ? [...prevData.fixedExpenses, newExpense]
        : [...prevData.variableExpenses, newExpense];
      
      return {
        ...prevData,
        [type === 'fixed' ? 'fixedExpenses' : 'variableExpenses']: updatedExpenses
      };
    });
  }, []);

  const removeExpense = useCallback((type: 'fixed' | 'variable', expenseId: string) => {
    setData(prevData => {
      const filteredExpenses = type === 'fixed'
        ? prevData.fixedExpenses.filter(e => e.id !== expenseId)
        : prevData.variableExpenses.filter(e => e.id !== expenseId);

      return {
        ...prevData,
        [type === 'fixed' ? 'fixedExpenses' : 'variableExpenses']: filteredExpenses
      };
    });
  }, []);

  const resetData = useCallback(() => {
    try {
        window.localStorage.removeItem(STORE_KEY);
        setData(getInitialState());
    } catch (error) {
        console.error("Failed to reset data in local storage", error);
    }
  }, []);
  
  return {
    ...data,
    isLoaded,
    setSalary,
    addExpense,
    removeExpense,
    resetData,
  };
}
