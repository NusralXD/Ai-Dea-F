import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { MailIcon } from './icons/MailIcon';

export const CTAForm: React.FC = () => {
    const { t } = useLanguage();
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email.trim() && /\S+@\S+\.\S+/.test(email)) {
            setSubmitted(true);
        }
    };

    return (
        <div className="bg-gradient-to-r from-brand-primary-600 to-indigo-700 p-6 sm:p-8 rounded-xl shadow-lg border border-brand-primary-500 text-white">
            {submitted ? (
                 <div className="text-center py-8">
                    <h3 className="text-2xl font-bold">{t('ctaSuccess')}</h3>
                </div>
            ) : (
                <div className="flex flex-col md:flex-row items-center gap-6">
                    <div className="flex-shrink-0 bg-white/20 p-4 rounded-full">
                        <MailIcon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-grow text-center md:text-left">
                        <h3 className="text-xl sm:text-2xl font-bold">{t('ctaTitle')}</h3>
                        <p className="mt-1 text-sm sm:text-base text-brand-primary-100">{t('ctaSubtitle')}</p>
                    </div>
                    <form onSubmit={handleSubmit} className="w-full md:w-auto flex-shrink-0 flex sm:flex-row flex-col gap-2">
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder={t('ctaPlaceholder')}
                            required
                            className="w-full md:w-64 px-4 py-2.5 text-sm bg-white/20 dark:bg-slate-900/50 rounded-md placeholder-brand-primary-200 focus:outline-none focus:ring-2 focus:ring-white transition-all text-white border-transparent focus:border-transparent focus:bg-white/30"
                        />
                        <button
                            type="submit"
                            className="px-5 py-2.5 text-sm font-semibold bg-white text-brand-primary-700 rounded-md shadow-sm hover:bg-brand-primary-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-primary-700 focus:ring-white transition-colors"
                        >
                            {t('ctaButton')}
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
}