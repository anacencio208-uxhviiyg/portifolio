import React, { useState } from 'react';
import { WelcomeScreen } from './components/WelcomeScreen';
import { ShopScreen } from './components/ShopScreen';
import { BeautyAdvisor } from './components/BeautyAdvisor';
import { AppState } from './types';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.WELCOME);

  const handleEnter = () => {
    setAppState(AppState.PORTFOLIO);
  };

  return (
    <div className="font-sans antialiased selection:bg-brand-accent/30">
      {appState === AppState.WELCOME && (
        <WelcomeScreen onEnter={handleEnter} />
      )}
      
      {appState === AppState.PORTFOLIO && (
        <>
          <ShopScreen />
          <BeautyAdvisor />
        </>
      )}
    </div>
  );
};

export default App;