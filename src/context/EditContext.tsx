import React, { createContext, useContext, useState, useEffect } from 'react';
import { Theme } from '../types';

interface EditContextType {
  isEditMode: boolean;
  setIsEditMode: (mode: boolean) => void;
  isAdmin: boolean;
  activeTheme: Theme | null;
  setActiveTheme: (theme: Theme | null) => void;
}

const EditContext = createContext<EditContextType | undefined>(undefined);

export const EditProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isEditMode, setIsEditMode] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [activeTheme, setActiveTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('admin_token');
    setIsAdmin(!!token);
  }, []);

  // Listen for storage changes (login/logout)
  useEffect(() => {
    const handleStorageChange = () => {
      const token = localStorage.getItem('admin_token');
      setIsAdmin(!!token);
      if (!token) setIsEditMode(false);
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <EditContext.Provider value={{ isEditMode, setIsEditMode, isAdmin, activeTheme, setActiveTheme }}>
      {children}
    </EditContext.Provider>
  );
};

export const useEdit = () => {
  const context = useContext(EditContext);
  if (context === undefined) {
    throw new Error('useEdit must be used within an EditProvider');
  }
  return context;
};
