import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { SunIcon } from './icons/SunIcon';
import { MoonIcon } from './icons/MoonIcon';
import { LogoIcon } from './icons/LogoIcon';
import { useAuth } from '../contexts/AuthContext';

export const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const { currentUser, logout } = useAuth();

  const baseButtonClass = "px-3 py-1.5 text-sm font-semibold rounded-md transition-colors duration-200 ease-in-out";
  const activeLangClass = "bg-brand-primary-600 text-white shadow-sm";
  const inactiveLangClass = "text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700";

  return (
    <header className="py-3 px-4 sm:px-8 bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg border-b border-slate-200 dark:border-slate-800 sticky top-0 z-20">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center gap-3">
            <LogoIcon className="w-9 h-9 text-brand-primary-500" />
            <div>
                <h1 className="text-lg font-bold text-slate-800 dark:text-slate-100">{t('title')}</h1>
                <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">{t('subtitle')}</p>
            </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          {currentUser && (
            <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-slate-600 dark:text-slate-300 hidden sm:inline">
                    {t('welcomeUser').replace('{name}', currentUser.name)}
                </span>
                <button 
                    onClick={logout}
                    className="px-3 py-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-md transition-colors"
                >
                    {t('logout')}
                </button>
            </div>
          )}
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
            <button
              onClick={() => setLanguage('id')}
              className={`${baseButtonClass} ${language === 'id' ? activeLangClass : inactiveLangClass}`}
            >
              ID
            </button>
            <button
              onClick={() => setLanguage('en')}
              className={`${baseButtonClass} ${language === 'en' ? activeLangClass : inactiveLangClass}`}
            >
              EN
            </button>
          </div>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors duration-200"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <MoonIcon className="w-5 h-5" /> : <SunIcon className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </header>
  );
};
