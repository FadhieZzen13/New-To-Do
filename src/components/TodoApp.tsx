import React, { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TaskCard } from './TaskCard';
import { AddTaskForm } from './AddTaskForm';
import { MotivationalText } from './MotivationalText';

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

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const categoryColors = {
    bug: 'text-red-400',
    feature: 'text-blue-400',
    learning: 'text-green-400',
    refactor: 'text-purple-400',
    meeting: 'text-yellow-400',
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Programmer's Todo
          </h1>
          <p className="text-muted-foreground mb-4">
            Keep your code organized, one task at a time
          </p>
          <MotivationalText />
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
              </button>
            ))}
          </div>
        </div>

        {/* Task List */}
        <div className="space-y-4">
          {filteredTasks.length === 0 ? (
            <div className="text-center py-12 animate-fade-in">
              <div className="text-6xl mb-4">🎯</div>
              <h3 className="text-xl font-semibold mb-2">No tasks found</h3>
              <p className="text-muted-foreground">
                {filter === 'completed' 
                  ? "No completed tasks yet. Get coding!" 
                  : "Ready to tackle some code? Add your first task!"}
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
                style={{ animationDelay: `${index * 0.1}s` }}
                className="animate-slide-up"
              />
            ))
          )}
        </div>

        {/* Task Stats */}
        {tasks.length > 0 && (
          <div className="mt-8 p-4 bg-secondary rounded-lg animate-fade-in">
            <div className="flex justify-between items-center text-sm text-muted-foreground">
              <span>Total: {tasks.length}</span>
              <span>Completed: {tasks.filter(t => t.completed).length}</span>
              <span>Active: {tasks.filter(t => !t.completed).length}</span>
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