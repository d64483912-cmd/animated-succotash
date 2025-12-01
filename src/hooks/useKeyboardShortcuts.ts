import { useEffect } from 'react';

interface ShortcutConfig {
  key: string;
  ctrlOrCmd?: boolean;
  shift?: boolean;
  callback: () => void;
}

export function useKeyboardShortcuts(shortcuts: ShortcutConfig[], enabled = true) {
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      shortcuts.forEach(({ key, ctrlOrCmd, shift, callback }) => {
        const modifierPressed = ctrlOrCmd ? (event.ctrlKey || event.metaKey) : true;
        const shiftPressed = shift ? event.shiftKey : !event.shiftKey;

        if (
          event.key.toLowerCase() === key.toLowerCase() &&
          modifierPressed &&
          shiftPressed
        ) {
          event.preventDefault();
          callback();
        }
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [shortcuts, enabled]);
}
