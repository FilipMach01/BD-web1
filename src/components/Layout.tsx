import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Settings, 
  Menu, 
  X, 
  ArrowLeft, 
  Moon, 
  Sun, 
  Globe, 
  ShieldCheck, 
  LogOut,
  Home as HomeIcon,
  LayoutDashboard,
  Info,
  Contact
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useAuth } from '@/src/context/AuthContext';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isLoggedIn, adminEmail, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const navLinks = [
    { name: 'Domů', path: '/', icon: HomeIcon },
    { name: 'Nástěnka', path: '/nastenka', icon: LayoutDashboard },
    { name: 'Dokumenty', path: '/zakladni-info', icon: Info },
    { name: 'Kontakty', path: '/kontakty', icon: Contact },
  ];

  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen bg-background text-on-surface flex flex-col font-['Public_Sans'] antialiased">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-surface/80 dark:bg-surface/80 backdrop-blur-md border-b border-outline-variant/30 flex justify-between items-center px-8 h-16">
        <Link to="/" className="text-xl font-bold text-primary dark:text-primary tracking-tight">
          BD Kutná Hora
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary dark:hover:text-white",
                location.pathname === link.path 
                  ? "text-primary dark:text-white border-b-2 border-primary pb-1" 
                  : "text-on-surface-variant dark:text-outline-variant"
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link 
            to="/admin" 
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary dark:hover:text-white",
              location.pathname === '/admin' ? "text-primary dark:text-white" : "text-on-surface-variant dark:text-outline-variant"
            )}
          >
            Admin
          </Link>
        </div>

        {/* Settings & Mobile Menu Toggle */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <button 
              onClick={() => setIsSettingsOpen(!isSettingsOpen)}
              className="flex items-center gap-2 text-on-surface-variant dark:text-outline-variant hover:text-primary dark:hover:text-white transition-all active:opacity-70"
            >
              <Settings className="w-5 h-5" />
              <span className="hidden sm:inline text-sm font-medium">Nastavení</span>
            </button>

            {isSettingsOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setIsSettingsOpen(false)} />
                <div className="absolute right-0 top-full mt-2 w-56 bg-surface-container-lowest dark:bg-zinc-900 rounded-xl shadow-xl border border-outline-variant/30 py-2 z-50">
                  <div className="px-4 py-2 text-xs font-bold text-on-surface-variant uppercase tracking-widest border-b border-outline-variant/20 mb-1">
                    Volby
                  </div>
                  <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-on-surface dark:text-white hover:bg-surface-container-high dark:hover:bg-zinc-800 transition-colors">
                    <Globe className="w-4 h-4" />
                    <span>Jazyk: Čeština</span>
                  </button>
                  <button 
                    onClick={() => setIsDarkMode(!isDarkMode)}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-on-surface dark:text-white hover:bg-surface-container-high dark:hover:bg-zinc-800 transition-colors"
                  >
                    {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                    <span>{isDarkMode ? 'Světlý režim' : 'Tmavý režim'}</span>
                  </button>
                  <Link 
                    to="/admin" 
                    onClick={() => setIsSettingsOpen(false)}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-on-surface dark:text-white hover:bg-surface-container-high dark:hover:bg-zinc-800 transition-colors no-underline"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Administrace</span>
                  </Link>
                  {isLoggedIn && (
                    <button 
                      onClick={() => { logout(); setIsSettingsOpen(false); }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Odhlásit se</span>
                    </button>
                  )}
                </div>
              </>
            )}
          </div>

          <button 
            className="md:hidden p-2 text-on-surface-variant dark:text-outline-variant"
            onClick={() => setIsMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {isMenuOpen && (
        <>
          <div className="fixed inset-0 bg-black/50 z-[90] md:hidden" onClick={() => setIsMenuOpen(false)} />
          <div className="fixed left-0 top-0 bottom-0 w-72 bg-white dark:bg-zinc-900 shadow-2xl p-6 flex flex-col z-[100] md:hidden">
            <div className="flex justify-between items-center mb-8">
              <span className="text-xl font-bold text-primary dark:text-white">BD Kutná Hora</span>
              <button onClick={() => setIsMenuOpen(false)} className="p-2 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-lg">
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                    location.pathname === link.path 
                      ? "bg-primary/10 text-primary font-bold" 
                      : "text-on-surface-variant dark:text-outline-variant hover:bg-gray-50 dark:hover:bg-zinc-800"
                  )}
                >
                  <link.icon className="w-5 h-5" />
                  {link.name}
                </Link>
              ))}
              <Link
                to="/admin"
                onClick={() => setIsMenuOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                  location.pathname === '/admin' 
                    ? "bg-primary/10 text-primary font-bold" 
                    : "text-on-surface-variant dark:text-outline-variant hover:bg-gray-50 dark:hover:bg-zinc-800"
                )}
              >
                <ShieldCheck className="w-5 h-5" />
                Administrace
              </Link>
            </nav>
            {isLoggedIn && (
              <div className="mt-auto pt-6 border-t border-outline-variant/20">
                <div className="text-xs text-on-surface-variant mb-2">Přihlášen jako</div>
                <div className="text-sm font-bold text-on-surface dark:text-white mb-3">{adminEmail}</div>
                <button 
                  onClick={() => { logout(); setIsMenuOpen(false); }}
                  className="w-full flex items-center gap-2 px-4 py-2.5 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 rounded-lg font-bold text-sm"
                >
                  <LogOut className="w-4 h-4" />
                  Odhlásit se
                </button>
              </div>
            )}
          </div>
        </>
      )}

      {/* Global Back Arrow (Left Middle) */}
      {!isHome && (
        <button 
          onClick={() => navigate('/')}
          className="fixed left-0 top-1/2 -translate-y-1/2 z-50 bg-primary text-white p-3 rounded-r-xl shadow-lg hover:pr-5 transition-all active:scale-95 duration-200 flex items-center justify-center group"
          title="Zpět na hlavní stranu"
        >
          <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
        </button>
      )}

      {/* Main Content */}
      <main className="flex-grow pt-16">
        {children}
      </main>

      {/* Footer */}
      <footer className="w-full bg-surface-container-low dark:bg-surface-container-low border-t border-outline-variant/20 px-8 py-12 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col gap-2 text-center md:text-left">
          <p className="text-xs font-bold text-primary dark:text-primary">
            Bytové družstvo Kutná Hora Strakoschova
          </p>
          <p className="text-xs text-on-surface-variant dark:text-outline-variant">
            © {new Date().getFullYear()} Bytové družstvo Kutná Hora. Všechna práva vyhrazena.
          </p>
          <p className="text-[10px] text-on-surface-variant/60 dark:text-outline-variant/40 uppercase tracking-wider">
            IČO: 234 45 823 | DIČ: CZ23445823
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-6 text-xs font-medium">
          <Link to="/zakladni-info" className="text-on-surface-variant dark:text-outline-variant hover:text-primary dark:hover:text-white transition-colors">Ochrana údajů</Link>
          <Link to="/zakladni-info" className="text-on-surface-variant dark:text-outline-variant hover:text-primary dark:hover:text-white transition-colors">Stanovy</Link>
          <Link to="/kontakty" className="text-on-surface-variant dark:text-outline-variant hover:text-primary dark:hover:text-white transition-colors">Kontakt</Link>
          <Link to="/kontakty" className="text-on-surface-variant dark:text-outline-variant hover:text-primary dark:hover:text-white transition-colors">Podpora</Link>
        </div>
      </footer>
    </div>
  );
};
