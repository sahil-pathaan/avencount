
import { useState, useCallback, useEffect } from 'react';
import { HistoryItem } from '../types';

const useCalculationHistory = (calculatorKey: string, maxItems: number = 10) => {
  const getInitialHistory = (): HistoryItem[] => {
    try {
      const item = window.localStorage.getItem(calculatorKey);
      return item ? JSON.parse(item) : [];
    } catch (error) {
      console.warn(`Error reading localStorage key "${calculatorKey}":`, error);
      return [];
    }
  };
  
  const [history, setHistory] = useState<HistoryItem[]>(getInitialHistory);
  
  useEffect(() => {
      // In case another tab modifies the history
      const handleStorageChange = (e: StorageEvent) => {
          if (e.key === calculatorKey) {
              setHistory(getInitialHistory());
          }
      };
      window.addEventListener('storage', handleStorageChange);
      return () => {
          window.removeEventListener('storage', handleStorageChange);
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [calculatorKey]);

  const addHistoryItem = useCallback((item: Omit<HistoryItem, 'id'>) => {
    const newHistoryItem = { ...item, id: new Date().toISOString() };
    setHistory(prevHistory => {
      const updatedHistory = [newHistoryItem, ...prevHistory].slice(0, maxItems);
      try {
        window.localStorage.setItem(calculatorKey, JSON.stringify(updatedHistory));
      } catch (error) {
         console.warn(`Error setting localStorage key "${calculatorKey}":`, error);
      }
      return updatedHistory;
    });
  }, [calculatorKey, maxItems]);

  const clearHistory = useCallback(() => {
    setHistory([]);
    try {
        window.localStorage.removeItem(calculatorKey);
    } catch (error) {
        console.warn(`Error removing localStorage key "${calculatorKey}":`, error);
    }
  }, [calculatorKey]);

  return { history, addHistoryItem, clearHistory };
};

export default useCalculationHistory;
