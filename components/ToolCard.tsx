import React from 'react';
import { Tool } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { ImageIcon } from './icons/ImageIcon';
import { TierProgressBar } from './TierProgressBar';

interface ToolCardProps {
  tool: Partial<Tool>;
  isLivePreview?: boolean;
}

const CardSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="mb-4">
    <h3 className="text-xs font-bold uppercase tracking-wider text-brand-primary-600 dark:text-brand-primary-400 mb-1.5">{title}</h3>
    <div className="text-slate-700 dark:text-slate-300 text-sm whitespace-pre-wrap prose prose-sm dark:prose-invert max-w-none prose-p:my-1 prose-ul:my-1 prose-li:my-0.5">{children || <span className="text-slate-400 dark:text-slate-500 italic">Not provided</span>}</div>
  </div>
);

export const ToolCard: React.FC<ToolCardProps> = ({ tool, isLivePreview = false }) => {
  const { t } = useLanguage();

  const sections: { key: keyof Tool, titleKey: string }[] = [
    { key: 'latarBelakang', titleKey: 'latarBelakang' },
    { key: 'fungsiTujuan', titleKey: 'fungsiTujuan' },
    { key: 'fiturUtama', titleKey: 'fiturUtama' },
    { key: 'fiturPendukung', titleKey: 'fiturPendukung' },
    { key: 'targetUser', titleKey: 'targetUser' },
    { key: 'benefit', titleKey: 'benefit' },
    { key: 'teknologi', titleKey: 'teknologi' },
    { key: 'monetisasi', titleKey: 'monetisasi' },
    { key: 'branding', titleKey: 'branding' },
    { key: 'catatan', titleKey: 'catatan' },
  ];

  const statusClasses: Record<string, string> = {
    Planning: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300',
    Development: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300',
    Launched: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
    OnHold: 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-300',
    Archived: 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-300',
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg overflow-hidden border border-slate-200 dark:border-slate-800 h-full flex flex-col">
        {isLivePreview && (
          <div className="px-6 py-3 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
            <h2 className="text-base font-bold text-slate-800 dark:text-slate-100 tracking-wide">{t('livePreview')}</h2>
          </div>
        )}
      <div className="p-6 overflow-y-auto">
        <div className="mb-6">
            {tool.generatedImage ? (
                <img src={tool.generatedImage} alt={tool.namaBrand || 'Generated image'} className="w-full aspect-square object-cover rounded-lg border border-slate-200 dark:border-slate-700" />
            ) : (
                <div className="w-full aspect-square bg-slate-100 dark:bg-slate-800/50 rounded-lg flex items-center justify-center border border-dashed border-slate-300 dark:border-slate-700">
                    <div className="text-center text-slate-400 dark:text-slate-500">
                        <ImageIcon className="w-8 h-8 mx-auto mb-2" />
                         <p className="text-sm font-medium">Image will appear here</p>
                    </div>
                </div>
            )}
        </div>

        <div className="mb-4">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{tool.namaUmum || t('namaUmum')}</p>
          <div className="flex items-baseline gap-3 flex-wrap">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">{tool.namaBrand || t('namaBrand')}</h2>
            {tool.category && <span className="inline-block bg-brand-primary-100 text-brand-primary-800 text-xs font-medium px-2.5 py-0.5 rounded-full dark:bg-brand-primary-900/50 dark:text-brand-primary-300">{tool.category}</span>}
          </div>
        </div>

        <div className="mb-4 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg space-y-2">
            <div className="flex items-center gap-2 text-sm">
                <span className="font-semibold text-slate-600 dark:text-slate-400">{t('projectStatus')}:</span>
                {tool.projectStatus ? (
                    <span className={`inline-block text-xs font-medium px-2.5 py-0.5 rounded-full ${statusClasses[tool.projectStatus as keyof typeof statusClasses]}`}>
                        {t(tool.projectStatus.toLowerCase() as any)}
                    </span>
                ) : <span className="text-slate-400 dark:text-slate-500 italic text-xs">Not set</span>}
            </div>
            {(tool.estimatedLaunchDate || tool.actualLaunchDate) && (
                 <div className="grid grid-cols-2 gap-4 text-sm">
                    {tool.estimatedLaunchDate && (
                        <div>
                            <span className="font-semibold text-slate-600 dark:text-slate-400 block text-xs">{t('estimatedLaunchDate')}:</span>
                            <span className="text-slate-800 dark:text-slate-200">{tool.estimatedLaunchDate}</span>
                        </div>
                    )}
                    {tool.actualLaunchDate && (
                        <div>
                            <span className="font-semibold text-slate-600 dark:text-slate-400 block text-xs">{t('actualLaunchDate')}:</span>
                            <span className="text-slate-800 dark:text-slate-200">{tool.actualLaunchDate}</span>
                        </div>
                    )}
                 </div>
            )}
        </div>


        <div className="mb-6 pb-4 border-b border-slate-200 dark:border-slate-800">
          {tool.tier !== undefined && tool.xp !== undefined && <TierProgressBar tier={tool.tier} xp={tool.xp} />}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
          {sections.map(section => (
            <CardSection key={section.key} title={t(section.titleKey as any)}>
              {tool[section.key]}
            </CardSection>
          ))}
        </div>
      </div>
    </div>
  );
};
