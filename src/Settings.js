// language and theme
import React, { createContext, useContext, useLayoutEffect, useState } from 'react';
import { formatPrice } from './utils/format';
import arabic from './data/ar.json';

const Settings = createContext(null);
const translate = (text) => arabic[text] ?? text;
const english = (text) => text;

export function SettingsProvider({ children }) {
  const [language, setLanguage] = useState(() => localStorage.getItem('language') || 'en');
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  const t = language === 'ar' ? translate : english;

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = language === 'ar' ? 'rtl' : 'ltr';
    root.dataset.theme = theme;
    localStorage.setItem('language', language);
    localStorage.setItem('theme', theme);
  }, [language, theme]);

  return (
    <Settings.Provider value={{ t, language, setLanguage, theme, setTheme, formatPrice: (value) => formatPrice(value, language) }}>
      {children}
    </Settings.Provider>
  );
}

export function useSettings() {
  return useContext(Settings);
}
