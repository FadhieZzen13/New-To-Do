import React, { useState, useEffect } from 'react';
import { Plus, Settings, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TaskCard } from './TaskCard';
import { AddTaskForm } from './AddTaskForm';
import { MotivationalText } from './MotivationalText';
import { ThemeSelector } from './ThemeSelector';
import { SearchBar } from './SearchBar';
import { TaskStats } from './TaskStats';
import { ExportImport } from './ExportImport';
import { KeyboardShortcuts } from './KeyboardShortcuts';

export interface Task {
  id: string;
  title: string;
  description: string;
  category: 'bug' | 'feature' | 'learning' | 'refactor' | 'meeting';
  priority: 'low' | 'medium' | 'high';
  completed: boolean;
  createdAt: Date;
}

export const TodoApp: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Load tasks from localStorage on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem('programmer-tasks');
    if (savedTasks) {
      const parsedTasks = JSON.parse(savedTasks).map((task: any) => ({
        ...task,
        createdAt: new Date(task.createdAt)
      }));
      setTasks(parsedTasks);
    }
  }, []);

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem('programmer-tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl+N or Cmd+N to add new task
      if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
        e.preventDefault();
        setShowAddForm(true);
      }
      
      // Ctrl+F or Cmd+F or / to focus search
      if (((e.ctrlKey || e.metaKey) && e.key === 'f') || e.key === '/') {
        e.preventDefault();
        const searchInput = document.querySelector('input[placeholder="Search tasks..."]') as HTMLInputElement;
        searchInput?.focus();
      }
      
      // Escape to close modals
      if (e.key === 'Escape') {
        setShowAddForm(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const addTask = (taskData: Omit<Task, 'id' | 'completed' | 'createdAt'>) => {
    const newTask: Task = {
      ...taskData,
      id: Date.now().toString(),
      completed: false,
      createdAt: new Date(),
    };
    setTasks(prev => [newTask, ...prev]);
    setShowAddForm(false);
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, ...updates } : task
    ));
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const toggleComplete = (id: string) => {
    updateTask(id, { completed: !tasks.find(t => t.id === id)?.completed });
  };

  const handleImport = (importedTasks: Task[]) => {
    setTasks(importedTasks);
  };

  // Filter and search tasks
  const filteredTasks = tasks.filter(task => {
    // Apply text search
    const matchesSearch = searchQuery === '' || 
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (!matchesSearch) return false;
    
    // Apply status filter
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-5xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <ExportImport tasks={tasks} onImport={handleImport} />
            </div>
            <div className="flex items-center gap-2">
              <KeyboardShortcuts />
              <ThemeSelector />
            </div>
          </div>
          
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Programmer's Todo
          </h1>
          <p className="text-muted-foreground mb-4">
            Keep your code organized, one task at a time
          </p>
          <MotivationalText />
        </div>

        {/* Stats */}
        <TaskStats tasks={tasks} />

        {/* Search Bar */}
        <div className="mb-6">
          <SearchBar 
            searchQuery={searchQuery} 
            onSearchChange={setSearchQuery}
          />
        </div>

        {/* Add Task Button */}
        <div className="flex justify-center mb-6">
          <Button
            onClick={() => setShowAddForm(true)}
            className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
            size="lg"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add New Task
            <span className="ml-2 text-xs opacity-75">Ctrl+N</span>
          </Button>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-8">
          <div className="flex bg-secondary rounded-lg p-1">
            {(['all', 'active', 'completed'] as const).map(filterType => (
              <button
                key={filterType}
                onClick={() => setFilter(filterType)}
                className={`px-4 py-2 rounded-md font-medium capitalize transition-all ${
                  filter === filterType
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {filterType}
                <span className="ml-2 text-xs opacity-60">
                  {filterType === 'all' 
                    ? tasks.length 
                    : filterType === 'active' 
                      ? tasks.filter(t => !t.completed).length 
                      : tasks.filter(t => t.completed).length
                  }
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Search Results Info */}
        {searchQuery && (
          <div className="text-center mb-4 text-sm text-muted-foreground">
            Found {filteredTasks.length} task{filteredTasks.length !== 1 ? 's' : ''} matching "{searchQuery}"
          </div>
        )}

        {/* Task List */}
        <div className="space-y-4">
          {filteredTasks.length === 0 ? (
            <div className="text-center py-12 animate-fade-in">
              <div className="text-6xl mb-4">
                {searchQuery ? '🔍' : filter === 'completed' ? '🏆' : '🎯'}
              </div>
              <h3 className="text-xl font-semibold mb-2">
                {searchQuery 
                  ? 'No matching tasks found' 
                  : filter === 'completed' 
                    ? 'No completed tasks yet' 
                    : 'No tasks found'
                }
              </h3>
              <p className="text-muted-foreground">
                {searchQuery 
                  ? `Try a different search term` 
                  : filter === 'completed' 
                    ? "Complete some tasks to see them here!" 
                    : "Ready to tackle some code? Add your first task!"
                }
              </p>
            </div>
          ) : (
            filteredTasks.map((task, index) => (
              <TaskCard
                key={task.id}
                task={task}
                onUpdate={updateTask}
                onDelete={deleteTask}
                onToggleComplete={toggleComplete}
                style={{ animationDelay: `${index * 0.05}s` }}
                className="animate-slide-up"
              />
            ))
          )}
        </div>

        {/* Coming Soon Badge */}
        {tasks.length > 1 && (
          <div className="mt-8 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent/10 border border-accent/20 rounded-full text-sm text-accent">
              <Zap className="w-4 h-4" />
              Coming Soon: Drag & Drop Reordering
            </div>
          </div>
        )}
      </div>

      {/* Add Task Modal */}
      {showAddForm && (
        <AddTaskForm
          onAdd={addTask}
          onClose={() => setShowAddForm(false)}
        />
      )}
    </div>
  );
};