import { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import HomePage from './pages/HomePage';
import ModerationPage from './pages/ModerationPage';
import AnalyticsPage from './pages/AnalyticsPage';
import ResearchPage from './pages/ResearchPage';
import AboutPage from './pages/AboutPage';

type Page = 'home' | 'moderation' | 'analytics' | 'research' | 'about';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [darkMode, setDarkMode] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : false
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':       return <HomePage onNavigate={setCurrentPage} />;
      case 'moderation': return <ModerationPage />;
      case 'analytics':  return <AnalyticsPage />;
      case 'research':   return <ResearchPage />;
      case 'about':      return <AboutPage />;
    }
  };

  return (
    <div className="min-h-screen bg-page text-primary transition-colors duration-300">
      <Navigation
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        darkMode={darkMode}
        onToggleDark={() => setDarkMode(d => !d)}
      />
      <main>{renderPage()}</main>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid rgb(var(--border))' }} className="mt-24 py-10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="label mb-1">© 2026 AI Content Moderation System</p>
            <p className="text-xs text-muted">Universitas Muhammadiyah Prof. DR. HAMKA</p>
          </div>
          <div className="flex items-center gap-3 label">
            <span>React</span>
            <span style={{ color: 'rgb(var(--border))' }}>·</span>
            <span>TypeScript</span>
            <span style={{ color: 'rgb(var(--border))' }}>·</span>
            <span>Vite</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
