import React from 'react';

export const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();
    return (
        <footer className="w-full py-3 px-4 sm:px-8 bg-slate-50 dark:bg-slate-900/80 border-t border-slate-200 dark:border-slate-800 flex-shrink-0">
            <div className="container mx-auto text-center text-xs text-slate-500 dark:text-slate-400">
                <p>&copy; {currentYear} AI-Dea. All rights reserved.</p>
            </div>
        </footer>
    );
}