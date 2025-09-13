import React from 'react';
import { Target, CheckCircle, Clock, TrendingUp } from 'lucide-react';
import { Task } from './TodoApp';

interface TaskStatsProps {
  tasks: Task[];
}

export const TaskStats: React.FC<TaskStatsProps> = ({ tasks }) => {
  const completed = tasks.filter(t => t.completed).length;
  const active = tasks.filter(t => !t.completed).length;
  const highPriority = tasks.filter(t => t.priority === 'high' && !t.completed).length;
  const completionRate = tasks.length > 0 ? Math.round((completed / tasks.length) * 100) : 0;

  const stats = [
    { icon: Target, label: 'Total Tasks', value: tasks.length, color: 'text-primary' },
    { icon: CheckCircle, label: 'Completed', value: completed, color: 'text-success' },
    { icon: Clock, label: 'Active', value: active, color: 'text-warning' },
    { icon: TrendingUp, label: 'Completion Rate', value: `${completionRate}%`, color: 'text-accent' },
  ];

  if (tasks.length === 0) return null;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      {stats.map((stat, index) => (
        <div 
          key={stat.label} 
          className="task-card p-4 text-center animate-fade-in"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <stat.icon className={`w-6 h-6 mx-auto mb-2 ${stat.color}`} />
          <div className="text-2xl font-bold mb-1">{stat.value}</div>
          <div className="text-xs text-muted-foreground">{stat.label}</div>
        </div>
      ))}
    </div>
  );
};