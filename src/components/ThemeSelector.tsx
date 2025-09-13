import React, { useState } from 'react';
import { Palette, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/contexts/ThemeContext';

export const ThemeSelector: React.FC = () => {
  const { theme, setTheme, themes } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className="hover:bg-accent/20"
        title="Change Theme"
      >
        <Palette className="w-4 h-4" />
      </Button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 top-full mt-2 w-48 bg-card border border-border rounded-lg shadow-lg z-50 animate-fade-in">
            <div className="p-3">
              <h3 className="text-sm font-medium mb-3">Choose Theme</h3>
              <div className="space-y-2">
                {themes.map((themeOption) => (
                  <button
                    key={themeOption.id}
                    onClick={() => {
                      setTheme(themeOption.id);
                      setIsOpen(false);
                    }}
                    className="w-full flex items-center gap-3 p-2 rounded-md hover:bg-accent/20 transition-colors"
                  >
                    <div className={`w-4 h-4 rounded-full ${themeOption.preview}`} />
                    <span className="text-sm flex-1 text-left">{themeOption.name}</span>
                    {theme === themeOption.id && (
                      <Check className="w-4 h-4 text-primary" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};