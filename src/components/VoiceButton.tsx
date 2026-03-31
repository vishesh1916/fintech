'use client';

import { Mic, MicOff, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface VoiceButtonProps {
  isListening: boolean;
  isSupported: boolean;
  isProcessing?: boolean;
  onClick: () => void;
  size?: 'small' | 'sm' | 'md' | 'lg';
}

export function VoiceButton({
  isListening,
  isSupported,
  isProcessing = false,
  onClick,
  size = 'lg',
}: VoiceButtonProps) {
  const sizeClasses = {
    small: 'w-8 h-8',
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-20 h-20',
  };

  const iconSizes = {
    small: 'w-4 h-4',
    sm: 'w-5 h-5',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
  };

  const isSmall = size === 'small';

  if (!isSupported) {
    return (
      <button
        disabled
        className={cn(
          sizeClasses[size],
          'rounded-full bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed flex items-center justify-center'
        )}
        title="Voice input not supported in this browser"
      >
        <MicOff className={iconSizes[size]} />
      </button>
    );
  }

  return (
    <div className="relative">
      {/* Pulse ring animation when listening */}
      {isListening && !isSmall && (
        <>
          <div
            className={cn(
              'absolute inset-0 rounded-full bg-red-500 animate-pulse-ring'
            )}
          />
          <div
            className={cn(
              'absolute inset-0 rounded-full bg-red-500 animate-pulse-ring'
            )}
            style={{ animationDelay: '0.5s' }}
          />
        </>
      )}

      <button
        onClick={onClick}
        disabled={isProcessing}
        className={cn(
          sizeClasses[size],
          'relative rounded-full flex items-center justify-center transition-all duration-200',
          !isSmall && 'shadow-lg',
          isListening
            ? 'bg-red-500 hover:bg-red-600 text-white'
            : 'bg-blue-600 hover:bg-blue-700 text-white',
          !isSmall && (isListening ? 'scale-110' : 'hover:scale-105'),
          isProcessing && 'opacity-70 cursor-wait'
        )}
        title={isListening ? 'Bolna band karein' : 'Bolna shuru karein (Hindi/English)'}
      >
        {isProcessing ? (
          <Loader2 className={cn(iconSizes[size], 'animate-spin')} />
        ) : isListening ? (
          <MicOff className={iconSizes[size]} />
        ) : (
          <Mic className={iconSizes[size]} />
        )}
      </button>

      {/* Label - only show for larger sizes */}
      {!isSmall && (
        <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-3">
          {isProcessing
            ? 'Processing...'
            : isListening
            ? '🎤 Listening... Boliye!'
            : 'Tap to speak'}
        </p>
      )}
    </div>
  );
}
