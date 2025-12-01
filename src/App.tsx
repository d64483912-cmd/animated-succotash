import { useState, useEffect } from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from './routes';
import { SplashScreen } from './components/PWA/SplashScreen';
import { InstallPrompt } from './components/PWA/InstallPrompt';
import { useStandaloneMode } from './hooks/useStandaloneMode';

function App() {
  const [showSplash, setShowSplash] = useState(false);
  const isStandalone = useStandaloneMode();

  useEffect(() => {
    // Only show splash on first load in standalone mode
    const hasSeenSplash = sessionStorage.getItem('splash-shown');

    if (isStandalone && !hasSeenSplash) {
      setShowSplash(true);
      sessionStorage.setItem('splash-shown', 'true');
      
      // Hide splash after 2 seconds
      setTimeout(() => setShowSplash(false), 2000);
    }
  }, [isStandalone]);

  return (
    <>
      {showSplash && <SplashScreen />}
      <RouterProvider router={router} />
      <InstallPrompt />
    </>
  );
}

export default App;