import { Menu, X, Moon, Sun, Brain } from 'lucide-react';
import { useState } from 'react';

type Page = 'home' | 'moderation' | 'analytics' | 'research' | 'about';

interface NavProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  darkMode: boolean;
  onToggleDark: () => void;
}

const navItems: { id: Page; label: string }[] = [
  { id: 'home',       label: 'Beranda' },
  { id: 'moderation', label: 'Moderasi' },
  { id: 'analytics',  label: 'Analitik' },
  { id: 'research',   label: 'Penelitian' },
  { id: 'about',      label: 'Tentang' },
];

export default function Navigation({ currentPage, onNavigate, darkMode, onToggleDark }: NavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: Page) => { onNavigate(page); setMobileOpen(false); };

  return (
    <nav className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8">
      <div
        className="max-w-6xl mx-auto px-4 sm:px-6 h-14 rounded-2xl flex items-center justify-between transition-all duration-300"
        style={{
          background: 'rgb(var(--bg-soft)/0.78)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgb(var(--border)/0.5)',
          boxShadow: '0 10px 30px -10px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.02)'
        }}
      >
        {/* Wordmark */}
        <button onClick={() => handleNav('home')} className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600 shadow-md shadow-indigo-500/20">
            <Brain className="w-4.5 h-4.5 text-white" />
          </div>
          <span className="font-bold text-sm tracking-tight hidden sm:block" style={{ color: 'rgb(var(--text))' }}>
            Moderasi AI
          </span>
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-0.5">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`nav-link ${currentPage === item.id ? 'nav-link-active' : ''}`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={onToggleDark}
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-all text-muted hover:text-primary hover:bg-zinc-200/20 dark:hover:bg-zinc-800/30"
            style={{ border: '1px solid rgb(var(--border)/0.6)' }}
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-8 h-8 rounded-lg flex items-center justify-center text-muted hover:text-primary hover:bg-zinc-200/20 dark:hover:bg-zinc-800/30"
            style={{ border: '1px solid rgb(var(--border)/0.6)' }}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div 
          className="md:hidden animate-fade-in mt-2 rounded-xl overflow-hidden shadow-lg" 
          style={{ 
            border: '1px solid rgb(var(--border)/0.5)', 
            background: 'rgb(var(--bg)/0.95)',
            backdropFilter: 'blur(16px)'
          }}
        >
          <div className="px-4 py-3 flex flex-col gap-1">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`nav-link text-left w-full ${currentPage === item.id ? 'nav-link-active' : ''}`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
