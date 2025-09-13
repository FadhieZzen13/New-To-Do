import React, { useRef } from 'react';
import { Download, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Task } from './TodoApp';
import { useToast } from '@/hooks/use-toast';

interface ExportImportProps {
  tasks: Task[];
  onImport: (tasks: Task[]) => void;
}

export const ExportImport: React.FC<ExportImportProps> = ({ tasks, onImport }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const exportTasks = () => {
    if (tasks.length === 0) {
      toast({
        title: "No tasks to export",
        description: "Add some tasks first!",
      });
      return;
    }

    const dataStr = JSON.stringify(tasks, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `programmer-tasks-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    toast({
      title: "Export successful! 📁",
      description: `Exported ${tasks.length} tasks`,
    });
  };

  const importTasks = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedTasks = JSON.parse(e.target?.result as string).map((task: any) => ({
          ...task,
          createdAt: new Date(task.createdAt)
        }));
        
        onImport(importedTasks);
        toast({
          title: "Import successful! 🎉",
          description: `Imported ${importedTasks.length} tasks`,
        });
      } catch (error) {
        toast({
          title: "Import failed",
          description: "Invalid file format",
          variant: "destructive",
        });
      }
    };
    reader.readAsText(file);
    
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="flex gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={exportTasks}
        className="flex items-center gap-2"
      >
        <Download className="w-4 h-4" />
        Export
      </Button>
      
      <Button
        variant="outline"
        size="sm"
        onClick={() => fileInputRef.current?.click()}
        className="flex items-center gap-2"
      >
        <Upload className="w-4 h-4" />
        Import
      </Button>
      
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={importTasks}
        className="hidden"
      />
    </div>
  );
};