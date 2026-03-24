import React from 'react';
import { 
  Building2, 
  Users, 
  CreditCard, 
  Clock, 
  MapPin, 
  Navigation,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

export const ZakladniInfo: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto pt-24 px-6 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="mb-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-8">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-primary dark:text-white leading-none mb-6">Základní informace</h1>
          <p className="text-xl text-on-surface-variant dark:text-outline-variant max-w-2xl leading-relaxed">
            Přehled identifikačních údajů, bankovního spojení a úředních hodin Bytového družstva Kutná Hora Strakoschova.
          </p>
        </div>
        <div className="lg:col-span-4 flex justify-start lg:justify-end">
          <div className="bg-secondary-container/20 px-4 py-2 rounded-full flex items-center gap-2 border border-secondary/20">
            <ShieldCheck className="w-5 h-5 text-secondary" />
            <span className="text-secondary font-bold text-sm tracking-wide uppercase">Oficiální portál</span>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Identity Card */}
        <section className="bg-surface-container-lowest dark:bg-zinc-900 p-8 rounded-xl shadow-sm border border-outline-variant/15">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <Building2 className="w-6 h-6 text-primary dark:text-cyan-400" />
            </div>
            <h2 className="text-2xl font-bold text-on-surface dark:text-white tracking-tight">Identifikace</h2>
          </div>
          <div className="space-y-6">
            <div>
              <label className="block text-[10px] font-bold text-on-surface-variant dark:text-outline-variant uppercase tracking-widest mb-1">Název</label>
              <p className="text-lg font-medium text-on-surface dark:text-white leading-snug">Bytové družstvo Kutná Hora Strakoschova</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-on-surface-variant dark:text-outline-variant uppercase tracking-widest mb-1">IČO</label>
                <p className="text-lg font-mono font-bold text-primary dark:text-cyan-400">234 45 823</p>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-on-surface-variant dark:text-outline-variant uppercase tracking-widest mb-1">DIČ</label>
                <p className="text-lg font-mono font-bold text-primary dark:text-cyan-400">CZ23445823</p>
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-on-surface-variant dark:text-outline-variant uppercase tracking-widest mb-1">Právní forma</label>
              <p className="text-lg font-medium text-on-surface dark:text-white">Bytové družstvo</p>
            </div>
          </div>
        </section>

        {/* Management Card */}
        <section className="bg-surface-container-lowest dark:bg-zinc-900 p-8 rounded-xl shadow-sm border border-outline-variant/15">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-lg bg-secondary-container/20 flex items-center justify-center">
              <Users className="w-6 h-6 text-secondary" />
            </div>
            <h2 className="text-2xl font-bold text-on-surface dark:text-white tracking-tight">Vedení</h2>
          </div>
          <div className="space-y-6">
            <div>
              <label className="block text-[10px] font-bold text-on-surface-variant dark:text-outline-variant uppercase tracking-widest mb-1">Předseda</label>
              <p className="text-lg font-medium text-on-surface dark:text-white">Ing. Marek Mach</p>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-on-surface-variant dark:text-outline-variant uppercase tracking-widest mb-1">Kontaktní osoba</label>
              <p className="text-lg font-medium text-on-surface dark:text-white">Veronika Páleníčková</p>
              <div className="mt-4 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-sm text-primary dark:text-cyan-400">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Ověřený zástupce</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bank Connection Card */}
        <section className="bg-primary text-on-primary p-8 rounded-xl shadow-xl relative overflow-hidden flex flex-col justify-between">
          <div className="relative z-10">
            <CreditCard className="w-10 h-10 mb-6 opacity-80 text-primary-fixed" />
            <h2 className="text-2xl font-bold mb-2 tracking-tight">Bankovní spojení</h2>
            <p className="text-on-primary/70 text-sm mb-8">Pro veškeré platby nájemného a služeb.</p>
          </div>
          <div className="relative z-10">
            <p className="text-3xl font-mono font-bold tracking-tighter mb-1">1122334455/0800</p>
            <p className="text-xs opacity-60 font-medium uppercase tracking-widest">Česká spořitelna, a.s.</p>
          </div>
          <CreditCard className="absolute -right-8 -bottom-8 w-48 h-48 opacity-10" />
        </section>

        {/* Office Hours Card */}
        <section className="bg-surface-container-low dark:bg-zinc-800 p-8 rounded-xl lg:row-span-2 flex flex-col shadow-sm">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-lg bg-surface-container-highest dark:bg-zinc-700 flex items-center justify-center">
              <Clock className="w-6 h-6 text-on-surface-variant dark:text-white" />
            </div>
            <h2 className="text-2xl font-bold text-on-surface dark:text-white tracking-tight">Úřední hodiny</h2>
          </div>
          <div className="space-y-4 flex-grow">
            {[
              { day: 'Pondělí', time: '08:00 – 11:00' },
              { day: 'Úterý', time: 'Zavřeno', closed: true },
              { day: 'Středa', time: '14:00 – 17:00' },
              { day: 'Čtvrtek', time: 'Zavřeno', closed: true },
              { day: 'Pátek', time: '08:00 – 10:00' }
            ].map((item) => (
              <div key={item.day} className="flex justify-between items-center py-3 border-b border-outline-variant/10 last:border-0">
                <span className="font-medium text-on-surface dark:text-white">{item.day}</span>
                <span className={cn(
                  "px-3 py-1 rounded text-sm font-bold",
                  item.closed 
                    ? "text-on-surface-variant/40 dark:text-outline-variant/20" 
                    : "bg-white dark:bg-zinc-900 text-primary dark:text-cyan-400 shadow-sm"
                )}>
                  {item.time}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-8 p-4 bg-primary/5 dark:bg-cyan-400/5 rounded-lg border border-primary/10">
            <p className="text-xs text-on-surface-variant dark:text-outline-variant leading-relaxed">
              Mimo úřední hodiny nás prosím kontaktujte e-mailem nebo využijte havarijní linku v sekci Kontakty.
            </p>
          </div>
        </section>

        {/* Map & Office Location */}
        <section className="bg-surface-container-lowest dark:bg-zinc-900 p-8 rounded-xl lg:col-span-2 shadow-sm border border-outline-variant/15 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-lg bg-tertiary-container/20 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-tertiary" />
                </div>
                <h2 className="text-2xl font-bold text-on-surface dark:text-white tracking-tight">Sídlo družstva</h2>
              </div>
              <div className="mb-8">
                <p className="text-xl font-bold text-on-surface dark:text-white">Strakoschova 123</p>
                <p className="text-lg text-on-surface-variant dark:text-outline-variant">284 01 Kutná Hora</p>
                <p className="text-sm text-on-surface-variant/60 dark:text-outline-variant/40 mt-2 italic">Budova A, 2. patro</p>
              </div>
            </div>
            <button 
              onClick={() => window.open('https://maps.google.com/maps/dir/?api=1&destination=Strakoschova,+Kutná+Hora', '_blank')}
              className="bg-surface-container-highest dark:bg-zinc-800 text-on-surface dark:text-white px-6 py-4 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-surface-container-high dark:hover:bg-zinc-700 transition-all active:scale-95 shadow-sm"
            >
              <Navigation className="w-4 h-4" />
              Navigovat do sídla
            </button>
          </div>
          <div className="h-64 md:h-full min-h-[240px] rounded-xl overflow-hidden relative group shadow-inner">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsYrjqr0ANLRvSZdkzisY8FRTdWZVQEM2UyI-JTYxIS-rTBaddkeHz_645yEtRNmfBl0epNfhPSN6-aMsb-lJkXU0AxNHfmRBF7rAvr4rJ9-B4KM24wCPe_eeUHQDufFwY4TvQBPUpq-VBBN-UIAB35goEcqnnrWGQD80ZdiDoVxH3MJJSDi4dtmW_gIKuIstTiTreqBj3TUzutg5Mgnmxppu-Rg5qI51T-P1bD1dSRqRyWqbhcx8mBiNRoCC7KT8-Xr9uEUHEhsw"
              alt="Mapa" 
              className="w-full h-full object-cover grayscale brightness-110 group-hover:grayscale-0 transition-all duration-700" 
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-primary/5 mix-blend-multiply"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <div className="absolute inset-0 bg-primary animate-ping rounded-full opacity-20 scale-150"></div>
                <MapPin className="w-10 h-10 text-primary relative z-10 fill-primary/20" />
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
