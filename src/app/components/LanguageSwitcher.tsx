'use client';

import React from 'react';
import { useTranslation } from 'react-i18next';

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'it' ? 'en' : 'it';
    i18n.changeLanguage(newLang);
    localStorage.setItem('language', newLang);
  };

  return (
    <button 
      onClick={toggleLanguage}
      className="px-3 py-1.5 text-xs font-mono uppercase tracking-widest border border-border bg-card hover:border-primary transition-colors flex items-center gap-1.5"
      style={{ borderRadius: '2px' }}
    >
      <span>{i18n.language === 'it' ? '🇬🇧 EN' : '🇮🇹 IT'}</span>
    </button>
  );
}