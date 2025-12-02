"use client";

import React, { createContext, useState, useContext, ReactNode } from 'react';
import type { Key } from '@/lib/locales/en';
import en from '@/lib/locales/en.json';
import ko from '@/lib/locales/ko.json';

type Language = 'en' | 'ko';

const translations: Record<Language, Record<Key, string>> = { en, ko };

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: Key, ...args: any[]) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: Key): string => {
    return translations[language][key] || translations['en'][key];
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
