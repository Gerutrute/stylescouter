"use client";

import React, { useState, useRef, useEffect, useCallback, useActionState } from 'react';
import { analyzeImageAction, type FormState } from '@/app/actions';
import { useLocalization } from '@/hooks/use-localization';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StyleScouterLogo, UploadIcon } from '@/components/icons';
import { ViralMetricsChart } from '@/components/viral-metrics-chart';
import { LanguageSwitcher } from '@/components/language-switcher';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import type { AnalysisResult } from '@/types';
import { useLanguage } from '@/contexts/language-context';

type Status = 'idle' | 'resizing' | 'analyzing' | 'success' | 'error';

const initialState: FormState = {
  success: false,
};

// Main Client Component
export default function ClientPage() {
  const [status, setStatus] = useState<Status>('idle');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [resizedDataUri, setResizedDataUri] = useState<string | null>(null);

  const [formState, formAction] = useActionState(analyzeImageAction, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();
  const t = useLocalization();
  const { language } = useLanguage();

  useEffect(() => {
    if (formState.success && formState.result) {
      setResult(formState.result);
      setStatus('success');
    } else if (formState.error) {
      toast({
        variant: "destructive",
        title: formState.errorType === 'safety' ? t('safetyWarningTitle') : t('errorTitle'),
        description: formState.error,
      });
      setStatus('error');
    }
  }, [formState, t, toast]);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setStatus('resizing');
    try {
      const resized = await resizeImage(file, 1024);
      setImagePreview(resized);
      setResizedDataUri(resized);
      // The useEffect below will submit the form
    } catch (error) {
      console.error("Image processing error:", error);
      toast({
        variant: "destructive",
        title: "Image Error",
        description: "Failed to process the image.",
      });
      setStatus('idle');
    }
  };

  useEffect(() => {
    if (resizedDataUri && formRef.current) {
        setStatus('analyzing');
        formRef.current.requestSubmit();
    }
  }, [resizedDataUri]);


  const handleReset = () => {
    setStatus('idle');
    setImagePreview(null);
    setResult(null);
    setResizedDataUri(null);
    if (formRef.current) {
      formRef.current.reset();
    }
  };

  const renderContent = () => {
    switch (status) {
      case 'idle':
      case 'error':
        return <UploadScreen onFileChange={handleFileChange} onReset={handleReset} status={status} />;
      case 'resizing':
      case 'analyzing':
        return <LoadingScreen imagePreview={imagePreview} status={status} />;
      case 'success':
        return result && imagePreview && <ResultScreen result={result} imagePreview={imagePreview} onReset={handleReset} />;
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col items-center justify-between min-h-screen p-4 sm:p-6 md:p-8 bg-background text-foreground">
      <header className="w-full max-w-5xl flex justify-between items-center">
        <div className="flex items-center gap-3">
          <StyleScouterLogo className="w-8 h-8" />
          <h1 className="text-xl font-bold tracking-wider uppercase text-primary">
            {t('appTitle')}
          </h1>
        </div>
        <LanguageSwitcher />
      </header>
      
      <main className="flex-grow flex items-center justify-center w-full py-8">
        <form ref={formRef} action={formAction}>
          {resizedDataUri && <input type="hidden" name="photoDataUri" value={resizedDataUri} />}
          <input type="hidden" name="language" value={language} />
          {renderContent()}
        </form>
      </main>

      <footer className="w-full text-center text-muted-foreground text-xs">
        <p>&copy; {new Date().getFullYear()} Style Scouter. All rights reserved.</p>
      </footer>
    </div>
  );
}


// --- Sub-components for different states ---

const UploadScreen = ({ onFileChange, onReset, status }: { onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void; onReset: () => void; status: Status }) => {
  const t = useLocalization();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    if (status === 'error') {
      onReset();
    }
    inputRef.current?.click();
  };

  return (
    <div className="flex flex-col items-center text-center gap-6 animate-in fade-in duration-500">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl md:text-4xl font-bold text-primary tracking-wide">{t('uploadTitle')}</h2>
        <p className="text-muted-foreground">{t('uploadSubtitle')}</p>
      </div>
      <input
        type="file"
        ref={inputRef}
        onChange={onFileChange}
        className="hidden"
        accept="image/png, image/jpeg, image/webp"
      />
      <Button
        onClick={handleClick}
        size="lg"
        className="bg-primary/10 border-2 border-dashed border-primary/50 hover:bg-primary/20 hover:border-primary text-primary h-24 px-12 text-lg gap-3 transition-all duration-300"
      >
        <UploadIcon className="w-6 h-6" />
        {t('uploadButton')}
      </Button>
    </div>
  );
};


const LoadingScreen = ({ imagePreview, status }: { imagePreview: string | null; status: Status }) => {
  const t = useLocalization();
  const [message, setMessage] = useState(t('analyzingMessages[0]'));

  useEffect(() => {
    if (status !== 'analyzing') return;
    const messages = t('analyzingMessages') as unknown as string[];
    const interval = setInterval(() => {
      setMessage(messages[Math.floor(Math.random() * messages.length)]);
    }, 2000);
    return () => clearInterval(interval);
  }, [status, t]);

  const title = status === 'resizing' ? t('resizing') : t('analyzingTitle');
  
  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-md">
       <div className="w-64 h-80 relative overflow-hidden rounded-lg border-2 border-primary/50 bg-black flex items-center justify-center">
        {imagePreview ? (
          <img src={imagePreview} alt="Outfit preview" className="w-full h-full object-cover" />
        ) : (
          <p className="text-muted-foreground text-sm">{t('uploading')}</p>
        )}
        <div className="absolute inset-0 bg-black/50" />
        {status === 'analyzing' && <div className="absolute h-1 w-full bg-primary/70 shadow-scanner-beam animate-scanner-beam" />}
      </div>
      <div className="text-center">
        <h2 className="text-2xl font-bold text-primary tracking-widest">{title}</h2>
        {status === 'analyzing' && <p className="text-muted-foreground h-4">{message}<span className="animate-caret-blink">_</span></p>}
      </div>
    </div>
  );
};

const ResultScreen = ({ result, imagePreview, onReset }: { result: AnalysisResult; imagePreview: string; onReset: () => void }) => {
  const t = useLocalization();

  const getThemeClasses = useCallback(() => {
    if (result.score > 80) return { bg: 'bg-result-green/10', text: 'text-result-green', border: 'border-result-green', color: 'hsl(var(--result-green))' };
    if (result.score > 50) return { bg: 'bg-result-yellow/10', text: 'text-result-yellow', border: 'border-result-yellow', color: 'hsl(var(--result-yellow))' };
    return { bg: 'bg-result-red/10', text: 'text-result-red', border: 'border-result-red', color: 'hsl(var(--result-red))' };
  }, [result.score]);

  const theme = getThemeClasses();
  
  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-6xl animate-in fade-in duration-500">
      <Card className={cn("w-full border-2 bg-card/50 backdrop-blur-sm", theme.border)}>
        <CardContent className="p-4 sm:p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="w-full aspect-[4/5] rounded-lg overflow-hidden border-2 border-primary/20">
            <img src={imagePreview} alt="Analyzed outfit" className="w-full h-full object-cover" />
          </div>
          <div className="flex flex-col gap-8">
              <CardHeader className="text-center p-0">
                <CardTitle className="text-2xl font-bold tracking-wider uppercase text-primary">
                  {t('resultTitle')}
                </CardTitle>
              </CardHeader>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
                <div className="flex flex-col items-center gap-4">
                  <div className={cn("flex flex-col items-center p-6 rounded-lg w-40 h-40 justify-center border-2", theme.bg, theme.border)}>
                    <p className={cn("text-sm uppercase tracking-widest", theme.text)}>{t('score')}</p>
                    <p className={cn("text-7xl font-bold", theme.text)}>{result.score}</p>
                  </div>
                  <div className="text-center">
                    <p className={cn("text-sm uppercase tracking-widest", theme.text)}>{t('class')}</p>
                    <p className="text-2xl font-semibold text-foreground">{result.userClass}</p>
                  </div>
                </div>
                <ViralMetricsChart data={result.viralMetrics} color={theme.color} />
              </div>

              <div className="space-y-2">
                <h3 className="text-center text-sm font-semibold uppercase tracking-widest text-primary">
                  {t('systemLog')}
                </h3>
                <div className="p-4 bg-black/50 rounded-md border border-dashed border-primary/20 text-sm text-muted-foreground font-mono max-h-40 overflow-y-auto">
                  <pre className="whitespace-pre-wrap">{result.systemLog}</pre>
                </div>
              </div>
            </div>
        </CardContent>
      </Card>
      <Button onClick={onReset} size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
        {t('tryAgain')}
      </Button>
    </div>
  );
};


// --- Utility Functions ---

function resizeImage(file: File, maxWidth: number): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const scale = maxWidth / img.width;
        canvas.width = maxWidth;
        canvas.height = img.height * scale;
        const ctx = canvas.getContext('2d');
        if (!ctx) return reject(new Error('Could not get canvas context'));
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL(file.type));
      };
      img.onerror = reject;
      img.src = event.target?.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
