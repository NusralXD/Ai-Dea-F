import React, { useState, useMemo } from 'react';
import { Tool } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { SearchIcon } from './icons/SearchIcon';
import { TrashIcon } from './icons/TrashIcon';
import { GoogleGenAI, Type } from '@google/genai';
import { LightBulbIcon } from './icons/LightBulbIcon';

const PlusIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
);

interface SidebarProps {
  tools: Tool[];
  activeToolId: string | null;
  onSelectTool: (tool: Tool) => void;
  onDeleteTool: (id: string) => void;
  onAddNew: () => void;
  onDevelopConcept: (idea: { namaUmum: string, namaBrand: string }) => void;
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const ideaSchema = {
    type: Type.OBJECT,
    properties: {
        namaUmum: { type: Type.STRING },
        namaBrand: { type: Type.STRING },
    },
    required: ['namaUmum', 'namaBrand']
};

export const Sidebar: React.FC<SidebarProps> = ({ tools, activeToolId, onSelectTool, onDeleteTool, onAddNew, onDevelopConcept }) => {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [generatedIdea, setGeneratedIdea] = useState<{namaUmum: string, namaBrand: string} | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [difficulty, setDifficulty] = useState('Medium'); // Easy, Medium, Hard

  const availableCategories = useMemo(() => {
    const categories = new Set(tools.map(tool => tool.category));
    return Array.from(categories).sort();
  }, [tools]);

  const filteredTools = tools.filter(tool => {
    const matchesSearch = tool.namaBrand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          tool.namaUmum.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || tool.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleGenerateIdea = async () => {
    setIsGenerating(true);
    setGeneratedIdea(null);
    try {
        const prompt = `Hasilkan satu ide konsep aplikasi digital yang unik dan menarik dengan tingkat kesulitan "${difficulty}".
- Kesulitan "Easy": Ide yang umum dan sederhana untuk dibuat.
- Kesulitan "Medium": Ide yang lebih spesifik atau kompleks.
- Kesulitan "Hard": Ide yang sangat ambisius atau menantang secara teknis.

Berikan hanya nama umum (namaUmum) dan nama brand (namaBrand) yang catchy untuk ide tersebut dalam format JSON.`;
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: ideaSchema
            }
        });
        const result = JSON.parse(response.text);
        setGeneratedIdea(result);
    } catch (error) {
        console.error("Error generating idea:", error);
    } finally {
        setIsGenerating(false);
    }
  }

  return (
    <aside className="w-full md:w-80 lg:w-96 flex-shrink-0 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col">
      <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex flex-col gap-3">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100">{t('myRecaps')}</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <SearchIcon className="h-4 w-4 text-slate-400 dark:text-slate-500" />
              </div>
              <input
                type="text"
                placeholder={t('searchPlaceholder')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-md border border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-800 py-1.5 pl-9 pr-3 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-brand-primary-500 transition-colors"
              />
            </div>
             <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full rounded-md border border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-800 py-1.5 px-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-brand-primary-500 transition-colors"
             >
                <option value="All">{t('allCategories')}</option>
                {availableCategories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
             </select>
        </div>

        <button
          onClick={onAddNew}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-white rounded-md bg-brand-primary-600 hover:bg-brand-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary-500 focus:ring-offset-slate-50 dark:focus:ring-offset-slate-900 transition-all duration-200 ease-in-out shadow-sm"
        >
          <PlusIcon className="w-5 h-5" />
          {t('addTool')}
        </button>
      </div>
      <div className="flex-grow overflow-y-auto">
        {tools.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
            <p className="font-semibold mb-2">It's quiet in here...</p>
            {t('noRecaps')}
          </div>
        ) : filteredTools.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
            <p className="font-semibold">{t('noResults')}</p>
          </div>
        ) : (
          <ul>
            {filteredTools.map((tool) => {
                const isSelected = activeToolId === tool.id;
                return (
                  <li key={tool.id} className="border-b border-slate-100 dark:border-slate-800">
                    <button
                      onClick={() => onSelectTool(tool)}
                      className={`w-full text-left p-4 group flex justify-between items-start gap-3 transition-colors duration-150 ${
                        isSelected
                          ? 'bg-brand-primary-50 dark:bg-brand-primary-900/40'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                      }`}
                    >
                      <div className="flex-grow">
                        <div className="flex items-center gap-2">
                           <span className={`flex-shrink-0 text-xs font-bold px-1.5 py-0.5 rounded-md ${isSelected ? 'bg-brand-primary-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'}`}>T{tool.tier}</span>
                           <p className={`font-semibold truncate ${isSelected ? 'text-brand-primary-700 dark:text-brand-primary-300' : 'text-slate-800 dark:text-slate-200'}`}>{tool.namaBrand || 'Untitled Recap'}</p>
                        </div>
                        <p className={`text-sm mt-1 ${isSelected ? 'text-brand-primary-600 dark:text-brand-primary-400' : 'text-slate-500 dark:text-slate-400'}`}>{tool.namaUmum}</p>
                      </div>
                      <div className="flex items-center flex-shrink-0">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              if (window.confirm(`Are you sure you want to delete "${tool.namaBrand}"?`)) {
                                onDeleteTool(tool.id);
                              }
                            }}
                            className="p-1.5 rounded-full text-slate-400 dark:text-slate-500 opacity-0 group-hover:opacity-100 focus:opacity-100 hover:bg-red-100 hover:text-red-600 dark:hover:bg-red-900/50 dark:hover:text-red-400 transition-all"
                            aria-label={`Delete ${tool.namaBrand}`}
                          >
                            <TrashIcon className="w-4 h-4" />
                          </button>
                      </div>
                    </button>
                  </li>
            )})}
          </ul>
        )}
      </div>
      <div className="p-4 border-t border-slate-200 dark:border-slate-800">
          <h3 className="text-base font-semibold text-slate-800 dark:text-slate-100 mb-3">{t('getInspired')}</h3>
          
          <div className="mb-3">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5 text-center">{t('difficulty')}</label>
              <div className="flex justify-center bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
                {(['Easy', 'Medium', 'Hard'] as const).map((level) => {
                    const isActive = difficulty === level;
                    return (
                        <button 
                          key={level} 
                          onClick={() => setDifficulty(level)} 
                          className={`w-full px-3 py-1.5 text-sm font-semibold rounded-md transition-colors duration-200 ease-in-out ${
                            isActive 
                                ? "bg-brand-primary-600 text-white shadow-sm"
                                : "text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                          }`}
                        >
                            {t(level.toLowerCase() as any)}
                        </button>
                    )
                })}
              </div>
          </div>

          <button
            onClick={handleGenerateIdea}
            disabled={isGenerating}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-white rounded-md bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-slate-50 dark:focus:ring-offset-slate-900 transition-all duration-200 ease-in-out shadow-sm"
          >
            <LightBulbIcon className="w-5 h-5"/>
            {isGenerating ? t('generatingIdea') : t('generateIdea')}
          </button>
          {(isGenerating || generatedIdea) && (
                <div className="mt-4 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg text-center animate-fade-in">
                  {isGenerating ? (
                        <div className="text-sm text-slate-500 dark:text-slate-400">{t('generatingIdea')}</div>
                  ) : generatedIdea && (
                      <div>
                          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{generatedIdea.namaUmum}</p>
                          <p className="text-xl font-bold text-slate-800 dark:text-slate-100">{generatedIdea.namaBrand}</p>
                          <button 
                              onClick={() => {
                                onDevelopConcept(generatedIdea);
                                setGeneratedIdea(null);
                              }}
                              className="mt-3 px-4 py-1.5 text-sm font-semibold text-white bg-brand-primary-600 hover:bg-brand-primary-700 rounded-md shadow-sm transition-colors"
                          >
                              {t('developConcept')}
                          </button>
                      </div>
                  )}
              </div>
          )}
      </div>
    </aside>
  );
};