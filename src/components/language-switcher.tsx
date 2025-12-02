"use client";

import { useLanguage } from '@/contexts/language-context';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-1 rounded-md p-1 bg-background/50 border">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setLanguage('en')}
        className={cn("px-2 py-1 h-auto text-xs", language === 'en' && 'bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground')}
      >
        EN
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setLanguage('ko')}
        className={cn("px-2 py-1 h-auto text-xs", language === 'ko' && 'bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground')}
      >
        KO
      </Button>
    </div>
  );
}
