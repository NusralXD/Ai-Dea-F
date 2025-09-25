

import React, { createContext, useContext } from 'react';
import { Language, Translations } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
// Fix: Correctly import from constants.ts now that it's a valid module.
import { UI_TEXT } from '../constants';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof typeof UI_TEXT) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useLocalStorage<Language>('language', 'id');

  const t = (key: keyof typeof UI_TEXT): string => {
    return UI_TEXT[key][language] || UI_TEXT[key]['en'];
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    {/* Fix: Corrected typo in the closing tag. `Language-Context.Provider` should be `LanguageContext.Provider`. */}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};