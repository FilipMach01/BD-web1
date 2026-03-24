import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ShieldCheck, 
  Lock, 
  Mail, 
  Key, 
  LogIn, 
  Info, 
  ShieldAlert,
  LayoutDashboard,
  LogOut,
  ArrowRight
} from 'lucide-react';
import { useAuth } from '@/src/context/AuthContext';
import { cn } from '@/src/lib/utils';

export const Admin: React.FC = () => {
  const navigate = useNavigate();
  const { isLoggedIn, adminEmail, login, logout } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Artificial delay for feel
    setTimeout(() => {
      if (login(email, password)) {
        navigate('/nastenka');
      } else {
        setError('Nesprávný e-mail nebo heslo. Zkuste to prosím znovu.');
        setIsLoading(false);
      }
    }, 800);
  };

  if (isLoggedIn) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 animate-in fade-in duration-500">
        <div className="w-full max-w-md text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-2xl mb-8 shadow-xl shadow-green-500/10">
            <ShieldCheck className="w-10 h-10 text-green-600 dark:text-green-400" />
          </div>
          <h1 className="text-3xl font-extrabold text-on-surface dark:text-white tracking-tight mb-2">Přihlášen jako administrátor</h1>
          <p className="text-on-surface-variant dark:text-outline-variant font-medium mb-10">{adminEmail}</p>
          
          <div className="grid gap-4">
            <button 
              onClick={() => navigate('/nastenka')}
              className="w-full py-4 px-6 bg-primary text-white font-bold rounded-xl shadow-lg hover:shadow-primary/20 transition-all active:scale-[0.98] flex items-center justify-center gap-3"
            >
              <LayoutDashboard className="w-5 h-5" />
              Přejít na nástěnku
              <ArrowRight className="w-4 h-4" />
            </button>
            <button 
              onClick={logout}
              className="w-full py-4 px-6 bg-red-50 dark:bg-red-900/10 text-red-700 dark:text-red-400 font-bold rounded-xl hover:bg-red-100 dark:hover:bg-red-900/20 transition-all flex items-center justify-center gap-3"
            >
              <LogOut className="w-5 h-5" />
              Odhlásit se
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 animate-in fade-in zoom-in-95 duration-500">
      <div className="w-full max-w-md">
        {/* Brand Identity */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-2xl mb-6 shadow-2xl shadow-primary/20">
            <ShieldCheck className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-extrabold text-primary dark:text-white tracking-tighter mb-2">BD Kutná Hora</h1>
          <p className="text-on-surface-variant dark:text-outline-variant font-bold text-xs uppercase tracking-[0.2em]">Administrační portál</p>
        </div>

        {/* Login Card */}
        <section className="bg-surface-container-lowest dark:bg-zinc-900 rounded-2xl shadow-2xl border border-outline-variant/10 overflow-hidden">
          <div className="bg-surface-container-low dark:bg-zinc-800 px-8 py-4 flex items-center gap-3 border-b border-outline-variant/10">
            <Lock className="w-4 h-4 text-primary dark:text-cyan-400" />
            <span className="text-[10px] font-bold text-on-surface-variant dark:text-outline-variant uppercase tracking-widest">Zabezpečený přístup</span>
          </div>
          
          <div className="p-8 md:p-10">
            {error && (
              <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl flex items-start gap-3 animate-in slide-in-from-top-2">
                <ShieldAlert className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                <p className="text-sm font-medium text-red-700 dark:text-red-300 leading-relaxed">{error}</p>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="block text-xs font-bold text-on-surface-variant dark:text-outline-variant uppercase tracking-wider ml-1" htmlFor="email">E-mailová adresa</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant dark:text-outline-variant group-focus-within:text-primary transition-colors" />
                  <input 
                    id="email"
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jmeno@bdkutnahora.cz"
                    className="w-full pl-12 pr-4 py-4 bg-surface-container-high dark:bg-zinc-800 border-none rounded-xl focus:ring-2 focus:ring-primary text-on-surface dark:text-white transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center ml-1">
                  <label className="block text-xs font-bold text-on-surface-variant dark:text-outline-variant uppercase tracking-wider" htmlFor="password">Heslo</label>
                  <button type="button" className="text-[10px] font-bold text-primary dark:text-cyan-400 hover:underline uppercase tracking-tighter">Zapomenuté heslo?</button>
                </div>
                <div className="relative group">
                  <Key className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant dark:text-outline-variant group-focus-within:text-primary transition-colors" />
                  <input 
                    id="password"
                    type="password" 
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-12 pr-4 py-4 bg-surface-container-high dark:bg-zinc-800 border-none rounded-xl focus:ring-2 focus:ring-primary text-on-surface dark:text-white transition-all"
                  />
                </div>
              </div>

              <button 
                type="submit"
                disabled={isLoading}
                className="w-full py-4 px-6 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 active:scale-[0.98] transition-all flex items-center justify-center gap-3 mt-8 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Přihlásit se</span>
                    <LogIn className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>

            {/* Demo Credentials - FIXED & PROMINENT */}
            <div className="mt-8 p-5 bg-primary/5 dark:bg-cyan-400/5 rounded-2xl border border-primary/10">
              <div className="flex items-center gap-2 mb-3">
                <Info className="w-4 h-4 text-primary dark:text-cyan-400" />
                <span className="text-[10px] font-bold text-primary dark:text-cyan-400 uppercase tracking-[0.2em]">Demo přístup</span>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-on-surface-variant dark:text-outline-variant">E-mail:</span>
                  <code className="bg-white dark:bg-zinc-800 px-2 py-1 rounded font-bold text-primary dark:text-cyan-400">admin@bdkutnahora.cz</code>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-on-surface-variant dark:text-outline-variant">Heslo:</span>
                  <code className="bg-white dark:bg-zinc-800 px-2 py-1 rounded font-bold text-primary dark:text-cyan-400">admin123</code>
                </div>
              </div>
            </div>
          </div>
        </section>

        <p className="mt-8 text-center text-on-surface-variant dark:text-outline-variant text-sm">
          Máte potíže s přihlášením? 
          <button onClick={() => navigate('/kontakty')} className="text-primary dark:text-cyan-400 font-bold underline underline-offset-4 hover:opacity-80 transition-all ml-2">Kontaktujte správce</button>
        </p>
      </div>
    </div>
  );
};
