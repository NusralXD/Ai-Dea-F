import React, { useMemo } from 'react';
import { Tool } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { BriefcaseIcon } from './icons/BriefcaseIcon';
import { CameraIcon } from './icons/CameraIcon';
import { CodeBracketIcon } from './icons/CodeBracketIcon';
import { CurrencyDollarIcon } from './icons/CurrencyDollarIcon';
import { RecentToolCard } from './RecentToolCard';
import { LightBulbIcon } from './icons/LightBulbIcon';
import { StarIcon } from './icons/StarIcon';
import { CTAForm } from './CTAForm';

interface DashboardProps {
  tools: Tool[];
  onSelectTool: (tool: Tool) => void;
}

const StatCard: React.FC<{
    icon: React.ReactNode;
    title: string;
    value: string | number;
    subtitle: string;
}> = ({ icon, title, value, subtitle }) => (
    <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-lg border border-slate-200 dark:border-slate-800 flex items-center gap-4">
        <div className="bg-brand-primary-100 dark:bg-brand-primary-900/50 p-3 rounded-full">
            {icon}
        </div>
        <div>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">{title}</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{value}</p>
            <p className="text-xs text-slate-400 dark:text-slate-500">{subtitle}</p>
        </div>
    </div>
);

export const Dashboard: React.FC<DashboardProps> = ({ tools, onSelectTool }) => {
  const { t } = useLanguage();

  const stats = useMemo(() => {
    const totalRecaps = tools.length;
    const recapsWithImage = tools.filter(t => t.generatedImage).length;
    
    // Fix: Explicitly type the initial value of the reduce accumulator to ensure TypeScript correctly infers the values as numbers, allowing arithmetic operations.
    const techCounts = tools.reduce((acc, tool) => {
        const techs = tool.teknologi.split(',').map(t => t.trim().toLowerCase().split(' ')[0]);
        techs.forEach(tech => {
            if (tech) acc[tech] = (acc[tech] || 0) + 1;
        });
        return acc;
    }, {} as Record<string, number>);

    const commonTech = Object.entries(techCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || '-';

    // Fix: Explicitly type the initial value of the reduce accumulator to ensure TypeScript correctly infers the values as numbers, allowing arithmetic operations.
    const monetizationCounts = tools.reduce((acc, tool) => {
        const models = tool.monetisasi.split(',').map(m => m.trim().toLowerCase().split(' ')[0]);
        models.forEach(model => {
            if (model) acc[model] = (acc[model] || 0) + 1;
        });
        return acc;
    }, {} as Record<string, number>);

    const commonMonetization = Object.entries(monetizationCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || '-';

    const totalTechs = tools.reduce((sum, tool) => {
        if (!tool.teknologi || tool.teknologi.trim() === '') return sum;
        return sum + tool.teknologi.split(',').length;
    }, 0);
    const avgTechComplexity = totalRecaps > 0 ? (totalTechs / totalRecaps).toFixed(1) : '0.0';

    // Fix: Explicitly type the initial value of the reduce accumulator to ensure TypeScript correctly infers the values as numbers, allowing arithmetic operations.
    const categoryCounts = tools.reduce((acc, tool) => {
        const category = tool.category;
        if (category) acc[category] = (acc[category] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);
    const commonCategory = Object.entries(categoryCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';
    
    const totalTiers = tools.reduce((sum, tool) => sum + tool.tier, 0);
    const avgTier = totalRecaps > 0 ? (totalTiers / totalRecaps).toFixed(1) : '1.0';


    return { totalRecaps, recapsWithImage, commonTech, commonMonetization, avgTechComplexity, commonCategory, avgTier };
  }, [tools]);

  const recentTools = tools.slice(0, 5);

  return (
    <div className="col-span-full flex flex-col gap-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <StatCard 
                icon={<BriefcaseIcon className="w-6 h-6 text-brand-primary-600 dark:text-brand-primary-300"/>}
                title={t('totalRecaps')}
                value={stats.totalRecaps}
                subtitle={t('totalRecapsSubtitle')}
            />
            <StatCard 
                icon={<CameraIcon className="w-6 h-6 text-brand-primary-600 dark:text-brand-primary-300"/>}
                title={t('recapsWithImage')}
                value={`${stats.recapsWithImage} / ${stats.totalRecaps}`}
                subtitle={t('recapsWithImageSubtitle')}
            />
            <StatCard 
                icon={<StarIcon className="w-6 h-6 text-brand-primary-600 dark:text-brand-primary-300"/>}
                title={t('avgTier')}
                value={stats.avgTier}
                subtitle={t('avgTierSubtitle')}
            />
             <StatCard 
                icon={<LightBulbIcon className="w-6 h-6 text-brand-primary-600 dark:text-brand-primary-300"/>}
                title={t('commonCategory')}
                value={stats.commonCategory}
                subtitle={t('commonCategorySubtitle')}
            />
            <StatCard 
                icon={<CodeBracketIcon className="w-6 h-6 text-brand-primary-600 dark:text-brand-primary-300"/>}
                title={t('commonTech')}
                value={stats.commonTech}
                subtitle={t('commonTechSubtitle')}
            />
            <StatCard 
                icon={<CurrencyDollarIcon className="w-6 h-6 text-brand-primary-600 dark:text-brand-primary-300"/>}
                title={t('commonMonetization')}
                value={stats.commonMonetization}
                subtitle={t('commonMonetizationSubtitle')}
            />
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-lg border border-slate-200 dark:border-slate-800">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-4">{t('recentAdditions')}</h3>
            <div className="space-y-3">
                {recentTools.length > 0 ? recentTools.map(tool => (
                    <RecentToolCard key={tool.id} tool={tool} onClick={() => onSelectTool(tool)} />
                )) : (
                    <p className="text-sm text-slate-500 dark:text-slate-400 text-center py-4">{t('noRecaps')}</p>
                )}
            </div>
        </div>
        <CTAForm />
    </div>
  );
};