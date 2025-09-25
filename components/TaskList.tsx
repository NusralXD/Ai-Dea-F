import React, { useState } from 'react';
import { Task } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { CircleIcon } from './icons/CircleIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { TrashIcon } from './icons/TrashIcon';

interface TaskListProps {
  toolId: string;
  tasks: Task[];
  onAddTask: (text: string, toolId: string) => void;
  onToggleTask: (taskId: string) => void;
  onDeleteTask: (taskId: string) => void;
}

export const TaskList: React.FC<TaskListProps> = ({ toolId, tasks, onAddTask, onToggleTask, onDeleteTask }) => {
  const { t } = useLanguage();
  const [newTaskText, setNewTaskText] = useState('');

  const toolTasks = tasks.filter(task => task.toolId === toolId).sort((a,b) => Number(a.completed) - Number(b.completed));

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTaskText.trim()) {
      onAddTask(newTaskText.trim(), toolId);
      setNewTaskText('');
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg border border-slate-200 dark:border-slate-800 flex flex-col">
      <div className="px-6 py-3 border-b border-slate-200 dark:border-slate-800">
        <h2 className="text-base font-bold text-slate-800 dark:text-slate-100 tracking-wide">
          {t('tasks')} 
        </h2>
      </div>
      <div className="p-6 flex-grow overflow-y-auto min-h-[200px]">
        <div className="space-y-3">
            {toolTasks.length > 0 ? (
                toolTasks.map(task => (
                    <div key={task.id} className="flex items-center gap-3 group">
                        <button onClick={() => onToggleTask(task.id)} className="flex-shrink-0 p-1">
                            {task.completed ? (
                                <CheckCircleIcon className="w-6 h-6 text-green-500" />
                            ) : (
                                <CircleIcon className="w-6 h-6 text-slate-300 dark:text-slate-600 group-hover:text-slate-400 dark:group-hover:text-slate-500 transition-colors" />
                            )}
                        </button>
                        <span className={`flex-grow text-sm ${task.completed ? 'text-slate-400 dark:text-slate-500 line-through' : 'text-slate-700 dark:text-slate-300'}`}>
                            {task.text}
                        </span>
                        <button 
                            onClick={() => onDeleteTask(task.id)} 
                            className="p-1.5 rounded-full text-slate-400 dark:text-slate-500 opacity-0 group-hover:opacity-100 focus:opacity-100 hover:bg-red-100 hover:text-red-600 dark:hover:bg-red-900/50 dark:hover:text-red-400 transition-all"
                            aria-label={t('deleteTask')}
                        >
                            <TrashIcon className="w-4 h-4"/>
                        </button>
                    </div>
                ))
            ) : (
                <p className="text-sm text-center text-slate-400 dark:text-slate-500 py-4">{t('noTasks')}</p>
            )}
        </div>
      </div>
      <form onSubmit={handleAddTask} className="p-4 border-t border-slate-200 dark:border-slate-800 flex gap-3 bg-slate-50/50 dark:bg-slate-900/50 rounded-b-xl">
        <input
          type="text"
          value={newTaskText}
          onChange={(e) => setNewTaskText(e.target.value)}
          placeholder={t('addNewTaskPlaceholder')}
          className="w-full px-3 py-2 text-sm text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary-500 focus:border-brand-primary-500 transition-colors"
        />
        <button type="submit" className="px-4 py-2 text-sm font-semibold text-white bg-brand-primary-600 hover:bg-brand-primary-700 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary-500 focus:ring-offset-slate-50 dark:focus:ring-offset-slate-900 transition-colors disabled:opacity-50" disabled={!newTaskText.trim()}>
          {t('addTask')}
        </button>
      </form>
    </div>
  );
};