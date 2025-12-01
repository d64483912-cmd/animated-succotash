import { useState, useCallback, useRef } from 'react';

export function useStreaming() {
  const [streamedText, setStreamedText] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const abortControllerRef = useRef<AbortController | null>(null);

  const startStreaming = useCallback((fullText: string, onComplete?: () => void) => {
    // Cancel any existing stream
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    abortControllerRef.current = new AbortController();
    const signal = abortControllerRef.current.signal;

    setIsStreaming(true);
    setStreamedText('');

    const words = fullText.split(' ');
    let currentIndex = 0;

    const streamInterval = setInterval(() => {
      if (signal.aborted) {
        clearInterval(streamInterval);
        return;
      }

      if (currentIndex < words.length) {
        setStreamedText(prev => prev + (currentIndex > 0 ? ' ' : '') + words[currentIndex]);
        currentIndex++;
      } else {
        clearInterval(streamInterval);
        setIsStreaming(false);
        onComplete?.();
      }
    }, 50); // ~20 words per second for smooth streaming

    return () => {
      clearInterval(streamInterval);
      abortControllerRef.current?.abort();
    };
  }, []);

  const stopStreaming = useCallback(() => {
    abortControllerRef.current?.abort();
    setIsStreaming(false);
  }, []);

  return {
    streamedText,
    isStreaming,
    startStreaming,
    stopStreaming,
  };
}
