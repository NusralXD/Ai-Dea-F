import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { ToolForm } from './components/ToolForm';
import { ToolCard } from './components/ToolCard';
import { Sidebar } from './components/Sidebar';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Tool, Task } from './types';
import { EMPTY_TOOL, SEED_DATA } from './constants';
import { ToolDetailModal } from './components/ToolDetailModal';
import { Dashboard } from './components/Dashboard';
import { TaskList } from './components/TaskList';
import { calculateToolXPAndTier } from './utils';
import { Footer } from './components/Footer';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Login } from './components/Login';
import { ShieldCheckIcon } from './components/icons/ShieldCheckIcon';

const MainApplication: React.FC = () => {
    const { currentUser } = useAuth();
    const { t } = useLanguage();
    // Data is now scoped to the logged-in user
    const [tools, setTools] = useLocalStorage<Tool[]>(`tools_${currentUser!.id}`, SEED_DATA);
    const [tasks, setTasks] = useLocalStorage<Task[]>(`tasks_${currentUser!.id}`, []);
    
    const [editingTool, setEditingTool] = useState<Tool | null | undefined>(undefined);
    const [viewingTool, setViewingTool] = useState<Tool | null>(null);
    const [livePreviewTool, setLivePreviewTool] = useState<Partial<Tool>>(EMPTY_TOOL);

    useEffect(() => {
        if (editingTool) {
        setLivePreviewTool(editingTool);
        } else if (editingTool === null) {
        // This is for a new tool, `livePreviewTool` might be pre-filled by handleDevelopConcept
        // or reset by handleAddNew. We don't need to do anything here.
        } else {
        setLivePreviewTool(EMPTY_TOOL);
        }
    }, [editingTool]);

    const recalculateAndUpdateSingleTool = (toolId: string, currentTasks: Task[], currentTools: Tool[]): Tool[] => {
        const tool = currentTools.find(t => t.id === toolId);
        if (!tool) return currentTools;

        const { xp, tier } = calculateToolXPAndTier(tool, currentTasks);

        if (tool.xp === xp && tool.tier === tier) return currentTools;

        return currentTools.map(t => (t.id === toolId ? { ...t, xp, tier } : t));
    };


    const handleAddTool = (toolData: Omit<Tool, 'id'>) => {
        const tempId = crypto.randomUUID();
        const { xp, tier } = calculateToolXPAndTier({ ...toolData, id: tempId }, tasks);
        const newTool: Tool = { ...toolData, id: tempId, xp, tier };
        const newTools = [newTool, ...tools];
        setTools(newTools);
        setEditingTool(newTool);
    };
    
    const handleUpdateTool = (updatedTool: Tool) => {
        const { xp, tier } = calculateToolXPAndTier(updatedTool, tasks);
        const fullyUpdatedTool = { ...updatedTool, xp, tier };
        setTools(tools.map(t => t.id === fullyUpdatedTool.id ? fullyUpdatedTool : t));
        setEditingTool(fullyUpdatedTool);
    };

    const handleDeleteTool = (id: string) => {
        const newTools = tools.filter(t => t.id !== id);
        setTools(newTools);
        
        const newTasks = tasks.filter(task => task.toolId !== id);
        setTasks(newTasks);

        if (viewingTool?.id === id) {
            setViewingTool(null);
        }
        if (editingTool?.id === id) {
            setEditingTool(undefined);
        }
    };

    const handleSelectTool = (tool: Tool) => {
        setViewingTool(tool);
        setEditingTool(undefined);
    };
    
    const handleAddNew = () => {
        setEditingTool(null);
        setViewingTool(null);
        setLivePreviewTool(EMPTY_TOOL);
    };

    const handleDevelopConcept = (idea: { namaUmum: string; namaBrand: string }) => {
        const prefilledData = { ...EMPTY_TOOL, ...idea };
        setLivePreviewTool(prefilledData);
        setEditingTool(null);
        setViewingTool(null);
    }
    
    const handleCancelEdit = () => {
        setEditingTool(undefined);
    }

    const handleRequestEdit = (tool: Tool) => {
        setViewingTool(null);
        setEditingTool(tool);
    }

    const handleAddTask = (text: string, toolId: string) => {
        const newTask: Task = {
        id: crypto.randomUUID(),
        toolId,
        text,
        completed: false
        };
        const newTasks = [newTask, ...tasks];
        setTasks(newTasks);
        setTools(prevTools => recalculateAndUpdateSingleTool(toolId, newTasks, prevTools));
    };

    const handleToggleTask = (taskId: string) => {
        const task = tasks.find(t => t.id === taskId);
        if (!task) return;

        const newTasks = tasks.map(t =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
        );
        setTasks(newTasks);
        setTools(prevTools => recalculateAndUpdateSingleTool(task.toolId, newTasks, prevTools));
    };

    const handleDeleteTask = (taskId: string) => {
        const task = tasks.find(t => t.id === taskId);
        if (!task) return;

        const newTasks = tasks.filter(t => t.id !== taskId);
        setTasks(newTasks);
        setTools(prevTools => recalculateAndUpdateSingleTool(task.toolId, newTasks, prevTools));
    };

    return (
        <div className="h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
            <Header />
            {currentUser?.role === 'admin' && (
                <div className="bg-yellow-100 dark:bg-yellow-900/50 border-y border-yellow-300 dark:border-yellow-800 text-yellow-800 dark:text-yellow-200 px-4 sm:px-8 py-2 flex-shrink-0">
                    <div className="container mx-auto flex items-center gap-3">
                        <ShieldCheckIcon className="w-6 h-6 flex-shrink-0" />
                        <div>
                            <p className="font-bold text-sm">{t('adminInstructionsTitle')}</p>
                            <p className="text-xs">{t('adminInstructionsBody')}</p>
                        </div>
                    </div>
                </div>
            )}
            <main className="flex-grow flex flex-col md:flex-row overflow-hidden">
                <Sidebar
                    tools={tools}
                    activeToolId={viewingTool?.id || editingTool?.id || null}
                    onSelectTool={handleSelectTool}
                    onDeleteTool={handleDeleteTool}
                    onAddNew={handleAddNew}
                    onDevelopConcept={handleDevelopConcept} 
                />
                <div className="flex-grow p-4 md:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-2 gap-8 overflow-y-auto">
                    {editingTool !== undefined ? (
                        <>
                        <div className="flex flex-col gap-8">
                            <ToolForm
                                onSubmit={handleAddTool}
                                onUpdate={handleUpdateTool}
                                onCancel={handleCancelEdit}
                                onSaveAsNew={handleAddTool}
                                editingTool={editingTool}
                                setLivePreviewTool={setLivePreviewTool}
                            />
                            {editingTool && (
                                <TaskList
                                    toolId={editingTool.id}
                                    tasks={tasks}
                                    onAddTask={handleAddTask}
                                    onToggleTask={handleToggleTask}
                                    onDeleteTask={handleDeleteTask}
                                />
                            )}
                        </div>
                        <ToolCard tool={livePreviewTool} isLivePreview={true}/>
                        </>
                    ) : (
                        <Dashboard 
                            tools={tools}
                            onSelectTool={handleSelectTool}
                        />
                    )}
                </div>
            </main>
            <Footer />
            <ToolDetailModal 
                tool={viewingTool}
                tasks={tasks}
                onClose={() => setViewingTool(null)}
                onEdit={handleRequestEdit}
                onDelete={handleDeleteTool}
                onAddTask={handleAddTask}
                onToggleTask={handleToggleTask}
                onDeleteTask={handleDeleteTask}
            />
        </div>
    );
};

const AuthenticatedApp: React.FC = () => {
  const { currentUser } = useAuth();
  
  if (!currentUser) {
    return <Login />;
  }
  
  return <MainApplication />;
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <AuthenticatedApp />
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
};

export default App;