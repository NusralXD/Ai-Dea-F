import React from 'react';
import { Tool, Task } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { CloseIcon } from './icons/CloseIcon';
import { ImageIcon } from './icons/ImageIcon';
import { PencilIcon } from './icons/PencilIcon';
import { TrashIcon } from './icons/TrashIcon';
import { TaskList } from './TaskList';
import { TierProgressBar } from './TierProgressBar';

interface ToolDetailModalProps {
  tool: Tool | null;
  tasks: Task[];
  onClose: () => void;
  onEdit: (tool: Tool) => void;
  onDelete: (id: string) => void;
  onAddTask: (text: string, toolId: string) => void;
  onToggleTask: (taskId: string) => void;
  onDeleteTask: (taskId: string) => void;
}

const CardSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="mb-4">
    <h3 className="text-xs font-bold uppercase tracking-wider text-brand-primary-600 dark:text-brand-primary-400 mb-1.5">{title}</h3>
    <div className="text-sm text-slate-700 dark:text-slate-300 whitespace-pre-wrap prose prose-sm dark:prose-invert max-w-none prose-p:my-1 prose-ul:my-1 prose-li:my-0.5">{children || <span className="text-slate-400 dark:text-slate-500 italic">Not provided</span>}</div>
  </div>
);

export const ToolDetailModal: React.FC<ToolDetailModalProps> = ({ tool, tasks, onClose, onEdit, onDelete, onAddTask, onToggleTask, onDeleteTask }) => {
  const { t } = useLanguage();

  if (!tool) {
    return null;
  }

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
  
  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete "${tool.namaBrand}"?`)) {
        onDelete(tool.id);
        onClose();
    }
  }

  const statusClasses: Record<string, string> = {
    Planning: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300',
    Development: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300',
    Launched: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
    OnHold: 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-300',
    Archived: 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-300',
  };

  return (
    <div 
      className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 flex items-center justify-center p-4" 
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div 
        className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 w-full max-w-4xl max-h-[90vh] flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        <header className="p-4 flex justify-between items-start border-b border-slate-200 dark:border-slate-800 flex-shrink-0">
          <div className="flex-grow">
            <div className="flex items-baseline gap-3 mb-1 flex-wrap">
                <h2 id="modal-title" className="text-lg font-bold text-slate-900 dark:text-white">{tool.namaBrand || t('namaBrand')}</h2>
                {tool.category && <span className="inline-block bg-brand-primary-100 text-brand-primary-800 text-xs font-medium px-2.5 py-0.5 rounded-full dark:bg-brand-primary-900/50 dark:text-brand-primary-300">{tool.category}</span>}
                 {tool.projectStatus && (
                    <span className={`inline-block text-xs font-medium px-2.5 py-0.5 rounded-full ${statusClasses[tool.projectStatus as keyof typeof statusClasses]}`}>
                        {t(tool.projectStatus.toLowerCase() as any)}
                    </span>
                 )}
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">{tool.namaUmum || t('namaUmum')}</p>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors flex-shrink-0 ml-4"
            aria-label={t('close')}
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </header>
        
        <main className="p-6 overflow-y-auto flex-grow">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <div className="mb-4">
                <TierProgressBar tier={tool.tier} xp={tool.xp} />
              </div>
               <div className="mb-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-brand-primary-600 dark:text-brand-primary-400 mb-1.5">{t('projectManagement')}</h3>
                  <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg text-sm space-y-1">
                      {tool.estimatedLaunchDate && (
                          <p><span className="font-semibold text-slate-600 dark:text-slate-400">{t('estimatedLaunchDate')}:</span> {tool.estimatedLaunchDate}</p>
                      )}
                      {tool.actualLaunchDate && (
                          <p><span className="font-semibold text-slate-600 dark:text-slate-400">{t('actualLaunchDate')}:</span> {tool.actualLaunchDate}</p>
                      )}
                      {!tool.estimatedLaunchDate && !tool.actualLaunchDate && <p className="text-slate-400 dark:text-slate-500 italic">No dates set.</p>}
                  </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="sm:col-span-1">
                    {tool.generatedImage ? (
                        <img src={tool.generatedImage} alt={tool.namaBrand || 'Generated image'} className="w-full aspect-square object-cover rounded-lg border border-slate-200 dark:border-slate-700" />
                    ) : (
                        <div className="w-full aspect-square bg-slate-100 dark:bg-slate-800/50 rounded-lg flex items-center justify-center border border-dashed border-slate-300 dark:border-slate-700">
                            <div className="text-center text-slate-400 dark:text-slate-500">
                                <ImageIcon className="w-8 h-8 mx-auto mb-2" />
                                <p className="text-sm font-medium">{t('noImage')}</p>
                            </div>
                        </div>
                    )}
                  </div>
                  <div className="sm:col-span-1">
                      {sections.slice(0, 2).map(section => (
                          <CardSection key={section.key} title={t(section.titleKey as any)}>
                              {tool[section.key]}
                          </CardSection>
                      ))}
                  </div>
                </div>
                 <div className="mt-4 space-y-4">
                  {sections.slice(2).map(section => (
                    <CardSection key={section.key} title={t(section.titleKey as any)}>
                      {tool[section.key]}
                    </CardSection>
                  ))}
                </div>
            </div>
            <div>
               <TaskList
                  toolId={tool.id}
                  tasks={tasks}
                  onAddTask={onAddTask}
                  onToggleTask={onToggleTask}
                  onDeleteTask={onDeleteTask}
                />
            </div>
          </div>
        </main>
        
        <footer className="p-4 flex justify-end gap-3 border-t border-slate-200 dark:border-slate-800 flex-shrink-0 bg-slate-50 dark:bg-slate-900/50 rounded-b-xl">
           <button 
                onClick={handleDelete}
                className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-red-600 dark:text-red-400 bg-white dark:bg-slate-800 hover:bg-red-50 dark:hover:bg-red-900/30 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm transition-colors"
            >
                <TrashIcon className="w-4 h-4"/>
                {t('delete')}
            </button>
            <button 
                onClick={() => onEdit(tool)}
                className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-brand-primary-600 hover:bg-brand-primary-700 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary-500 focus:ring-offset-slate-50 dark:focus:ring-offset-slate-900 transition-colors"
            >
               <PencilIcon className="w-4 h-4" />
                {t('edit')}
            </button>
        </footer>
      </div>
    </div>
  );
};
