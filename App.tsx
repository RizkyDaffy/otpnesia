import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Start from './pages/Start';
import Dashboard from './pages/Dashboard';

const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState(() => {
    try {
      return window.location.pathname;
    } catch {
      return '/';
    }
  });

  useEffect(() => {
    const handlePopState = () => {
      try {
        setCurrentPath(window.location.pathname);
      } catch {
        // Fallback or ignore if location is inaccessible
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string) => {
    try {
      window.history.pushState({}, '', path);
    } catch (e) {
      // Ignore SecurityError
    }
    setCurrentPath(path);
    if (!path.startsWith('/dashboard')) {
      window.scrollTo(0, 0);
    }
  };

  // Router Logic
  const renderPage = () => {
    if (currentPath === '/login') return <Login navigate={navigate} />;
    if (currentPath === '/start') return <Start navigate={navigate} />;
    
    // Check if path starts with /dashboard (handling sub-routes)
    if (currentPath.startsWith('/dashboard')) {
      return <Dashboard navigate={navigate} currentPath={currentPath} />;
    }

    // Default to Home
    return <Home navigate={navigate} />;
  };

  const isHome = currentPath === '/' || currentPath === '';
  const isDashboard = currentPath.startsWith('/dashboard');

  return (
    <div className="bg-[#050505] min-h-screen text-white selection:bg-brand-500/30 font-sans">
      {/* Navbar is hidden on Dashboard, visible elsewhere */}
      {!isDashboard && (
        <Navbar 
          navigate={navigate} 
          transparent={isHome} 
        />
      )}
      
      <main>
        {renderPage()}
      </main>

      {/* Footer is hidden on Dashboard */}
      {!isDashboard && (
        <footer className="bg-black py-12 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-gray-500 text-sm">© 2024 KlyroSoft Technology Indonesia. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-500 hover:text-white text-sm">Privasi</a>
              <a href="#" className="text-gray-500 hover:text-white text-sm">ketentuan</a>
              <a href="#" className="text-gray-500 hover:text-white text-sm">Instagram</a>
              <a href="#" className="text-gray-500 hover:text-white text-sm">GitHub</a>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};

export default App;