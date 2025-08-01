import { useState, useEffect } from 'react';

export const useLocalStorage = <T>(key: string, initialValue: T) => {
  // Get value from localStorage or use initial value
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Return a wrapped version of useState's setter function that persists the new value to localStorage
  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  };

  // Listen for changes to this localStorage key from other tabs/windows
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === key && e.newValue !== null) {
        try {
          setStoredValue(JSON.parse(e.newValue));
        } catch (error) {
          console.error(`Error parsing localStorage value for key "${key}":`, error);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [key]);

  return [storedValue, setValue] as const;
};

// Utility functions for user data management
export const getUserName = (): string => {
  try {
    return localStorage.getItem('userName') || '';
  } catch (error) {
    console.error('Error getting userName from localStorage:', error);
    return '';
  }
};

export const setUserName = (name: string): void => {
  try {
    localStorage.setItem('userName', name);
  } catch (error) {
    console.error('Error setting userName to localStorage:', error);
  }
};

export const clearUserData = (): void => {
  try {
    localStorage.removeItem('userName');
    localStorage.removeItem('quizData');
  } catch (error) {
    console.error('Error clearing user data from localStorage:', error);
  }
}; 