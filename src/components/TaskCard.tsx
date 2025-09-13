import React, { useState } from 'react';
import { Check, Edit2, Trash2, Calendar, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Task } from './TodoApp';

interface TaskCardProps {
  task: Task;
  onUpdate: (id: string, updates: Partial<Task>) => void;
  onDelete: (id: string) => void;
  onToggleComplete: (id: string) => void;
  className?: string;
  style?: React.CSSProperties;
}

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onUpdate,
  onDelete,
  onToggleComplete,
  className = '',
  style
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    title: task.title,
    description: task.description,
    category: task.category,
    priority: task.priority,
  });

  const handleSave = () => {
    onUpdate(task.id, editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData({
      title: task.title,
      description: task.description,
      category: task.category,
      priority: task.priority,
    });
    setIsEditing(false);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-500 bg-red-500/5';
      case 'medium': return 'border-l-yellow-500 bg-yellow-500/5';
      case 'low': return 'border-l-green-500 bg-green-500/5';
      default: return 'border-l-gray-500';
    }
  };

  const getCategoryIcon = (category: string) => {
    const icons = {
      bug: '🐛',
      feature: '✨',
      learning: '📚',
      refactor: '🔧',
      meeting: '👥',
    };
    return icons[category as keyof typeof icons] || '📝';
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      bug: 'text-red-400 bg-red-500/10',
      feature: 'text-blue-400 bg-blue-500/10',
      learning: 'text-green-400 bg-green-500/10',
      refactor: 'text-purple-400 bg-purple-500/10',
      meeting: 'text-yellow-400 bg-yellow-500/10',
    };
    return colors[category as keyof typeof colors] || 'text-gray-400 bg-gray-500/10';
  };

  return (
    <div 
      className={`task-card border-l-4 ${getPriorityColor(task.priority)} ${task.completed ? 'opacity-60' : ''} ${className}`}
      style={style}
    >
      <div className="flex items-start gap-3">
        {/* Complete Button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onToggleComplete(task.id)}
          className={`mt-1 p-1 rounded-full ${
            task.completed 
              ? 'bg-success text-success-foreground' 
              : 'hover:bg-success/20 hover:text-success'
          }`}
        >
          <Check className="w-4 h-4" />
        </Button>

        {/* Task Content */}
        <div className="flex-1 min-w-0">
          {isEditing ? (
            <div className="space-y-3">
              <Input
                value={editData.title}
                onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                placeholder="Task title"
                className="font-semibold"
              />
              <Textarea
                value={editData.description}
                onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                placeholder="Task description"
                rows={3}
              />
              <div className="flex gap-2">
                <Select value={editData.category} onValueChange={(value: any) => setEditData({ ...editData, category: value })}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="bug">🐛 Bug</SelectItem>
                    <SelectItem value="feature">✨ Feature</SelectItem>
                    <SelectItem value="learning">📚 Learning</SelectItem>
                    <SelectItem value="refactor">🔧 Refactor</SelectItem>
                    <SelectItem value="meeting">👥 Meeting</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={editData.priority} onValueChange={(value: any) => setEditData({ ...editData, priority: value })}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex gap-2">
                <Button size="sm" onClick={handleSave}>Save</Button>
                <Button size="sm" variant="outline" onClick={handleCancel}>Cancel</Button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-2 mb-2">
                <h3 className={`font-semibold text-lg ${task.completed ? 'line-through text-muted-foreground' : ''}`}>
                  {task.title}
                </h3>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(task.category)}`}>
                  {getCategoryIcon(task.category)} {task.category}
                </span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium border ${
                  task.priority === 'high' ? 'priority-high' :
                  task.priority === 'medium' ? 'priority-medium' : 'priority-low'
                }`}>
                  {task.priority}
                </span>
              </div>
              {task.description && (
                <p className={`text-muted-foreground mb-3 ${task.completed ? 'line-through' : ''}`}>
                  {task.description}
                </p>
              )}
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Calendar className="w-3 h-3" />
                {task.createdAt.toLocaleDateString()}
              </div>
            </>
          )}
        </div>

        {/* Action Buttons */}
        {!isEditing && (
          <div className="flex gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsEditing(true)}
              className="p-1 hover:bg-accent/20"
            >
              <Edit2 className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(task.id)}
              className="p-1 hover:bg-destructive/20 hover:text-destructive"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};