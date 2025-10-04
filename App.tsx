import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LoadingScreen } from './components/LoadingScreen';
import { SpaceBackground } from './components/SpaceBackground';
import { Navigation } from './components/Navigation';
import { TabLayout } from './components/TabLayout';
import { Toaster } from 'react-hot-toast';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('search');

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  if (isLoading) {
    return <LoadingScreen onComplete={handleLoadingComplete} />;
  }

  return (
    <ErrorBoundary>
      <AppProvider>
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 relative overflow-hidden">
          {/* Animated Space Background */}
          <SpaceBackground />
          
          {/* Navigation */}
          <Navigation activeTab={activeTab} onTabChange={handleTabChange} />

          {/* Main Content */}
          <TabLayout activeTab={activeTab} />

          {/* Footer */}
          <footer className="relative z-10 mt-12">
            <div className="max-w-7xl mx-auto px-6 mb-6">
              <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 shadow-2xl">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-white/80">
                  <div>
                    <h4 className="text-white font-semibold mb-2 flex items-center gap-2">
                      🚀 NASA Space Apps Challenge 2025
                    </h4>
                    <p>Built by the Angolan Aerospace Team</p>
                    <p>Embiggen Your Eyes! - Interactive Space Image Explorer</p>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-2 flex items-center gap-2">
                      🔧 Built With
                    </h4>
                    <p>React • TypeScript • Three.js • Framer Motion • NASA API</p>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-2 flex items-center gap-2">
                      📡 Data Source
                    </h4>
                    <p>NASA Images API • Hubble • JWST • Mars Rovers</p>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-white/20">
                  <p className="text-xs text-white/60 text-center">
                    This project is for educational purposes and NASA Space Apps Challenge demonstration.
                  </p>
                </div>
              </div>
            </div>
          </footer>
          
          {/* Toast Notifications */}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: 'rgba(0, 0, 0, 0.8)',
                color: '#fff',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
              },
            }}
          />
        </div>
      </AppProvider>
    </ErrorBoundary>
  );
}

export default App;
