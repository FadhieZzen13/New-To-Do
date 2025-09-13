import React, { useState } from 'react';
import { Keyboard } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const KeyboardShortcuts: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const shortcuts = [
    { key: 'Ctrl + N', action: 'Add new task' },
    { key: 'Ctrl + F', action: 'Focus search' },
    { key: 'Escape', action: 'Close modals' },
    { key: '/', action: 'Focus search' },
    { key: 'Tab', action: 'Navigate between elements' },
  ];

  return (
    <div className="relative">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className="hover:bg-accent/20"
        title="Keyboard Shortcuts"
      >
        <Keyboard className="w-4 h-4" />
      </Button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 top-full mt-2 w-64 bg-card border border-border rounded-lg shadow-lg z-50 animate-fade-in">
            <div className="p-4">
              <h3 className="text-sm font-medium mb-3">Keyboard Shortcuts</h3>
              <div className="space-y-2">
                {shortcuts.map((shortcut, index) => (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{shortcut.action}</span>
                    <code className="px-2 py-1 bg-muted rounded text-xs font-mono">
                      {shortcut.key}
                    </code>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};