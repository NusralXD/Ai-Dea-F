import React from 'react';
import { Tool } from '../types';
import { ImageIcon } from './icons/ImageIcon';

interface RecentToolCardProps {
  tool: Tool;
  onClick: () => void;
}

export const RecentToolCard: React.FC<RecentToolCardProps> = ({ tool, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="w-full text-left p-3 flex items-center gap-4 rounded-lg transition-colors bg-slate-50/50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800"
    >
      <div className="flex-shrink-0">
        {tool.generatedImage ? (
          <img src={tool.generatedImage} alt={tool.namaBrand} className="w-12 h-12 rounded-md object-cover bg-slate-200 dark:bg-slate-700" />
        ) : (
          <div className="w-12 h-12 rounded-md bg-slate-200 dark:bg-slate-700 flex items-center justify-center">
            <ImageIcon className="w-6 h-6 text-slate-400 dark:text-slate-500" />
          </div>
        )}
      </div>
      <div className="flex-grow overflow-hidden">
        <div className="flex items-center gap-2">
            <span className="flex-shrink-0 text-xs font-bold px-1.5 py-0.5 rounded-md bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">T{tool.tier}</span>
            <p className="font-semibold text-slate-800 dark:text-slate-200 truncate">{tool.namaBrand}</p>
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-400 truncate mt-1">{tool.namaUmum}</p>
      </div>
      <div className="flex-shrink-0">
        <p className="text-xs text-slate-400 dark:text-slate-500 px-2 py-1 bg-white dark:bg-slate-700/50 rounded-full border border-slate-200 dark:border-slate-700">{tool.teknologi.split(',')[0]?.trim()}</p>
      </div>
    </button>
  );
};
