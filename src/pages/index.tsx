import { useEffect } from 'react';
import { MainLayout } from '../components/Layout/MainLayout';
import { Toaster } from '../components/ui/sonner';
import { useUIStore } from '../stores/uiStore';

export default function HomePage() {
  const { theme } = useUIStore();

  // Apply theme on mount
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  return (
    <>
      <MainLayout />
      <Toaster position="top-right" />
    </>
  );
}
