import React from 'react';
import { Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Info, 
  ArrowRight, 
  CheckCircle2, 
  CreditCard, 
  MapPin,
  ChevronRight
} from 'lucide-react';

export const Home: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-500">
      {/* Hero Section */}
      <section className="relative w-full h-[600px] flex items-center bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-40 mix-blend-overlay">
          <img 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBz0uqjxeyUGwhv69wn00K_W1rKPTk1XGPshqyjZ1vB1g8fHpS5UTd51XBEzRj7mu6L6XyO6GKp42E5pyHVV1g062sD_TZymNBRS_d2KgHvC5Ptv_doLiTXff3T7VPNZEC5ScoXS2iSgWXpyrsGXvo3EWJdIA7jllojlkY-GJVlc5YchuvmZHnX-oaAgV5RGSczI0ElTO5CdkvsF4XE6xDrbsGzjwSEkACsiJsGj3qORIitH5mQVgw-L759vozdrmOJmEN78tGgdCI"
            alt="Moderní architektura"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-tr from-primary via-primary-container/40 to-transparent"></div>
        <div className="container mx-auto px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-on-primary text-5xl md:text-7xl font-extrabold tracking-tighter leading-tight mb-6">
              Bytové družstvo <br/><span className="text-primary-fixed">Kutná Hora.</span>
            </h1>
            <p className="text-primary-fixed/80 text-lg md:text-xl max-w-xl font-light leading-relaxed">
              Bytové družstvo Kutná Hora, Strakoschova. Transparentní správa, moderní zázemí a úcta k lokalitě.
            </p>
          </div>
        </div>
      </section>

      {/* Bento Grid */}
      <section className="container mx-auto px-8 -mt-20 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Notice Board Card */}
          <Link 
            to="/nastenka"
            className="bg-surface-container-lowest dark:bg-zinc-900 p-8 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 group no-underline"
          >
            <div className="flex justify-between items-start mb-12">
              <LayoutDashboard className="w-10 h-10 text-primary dark:text-cyan-400" />
              <span className="bg-secondary-container text-on-secondary-container px-3 py-1 text-[10px] font-bold tracking-widest uppercase rounded-full">
                3 Nové
              </span>
            </div>
            <h3 className="text-2xl font-bold text-primary dark:text-white mb-2">Nástěnka</h3>
            <p className="text-on-surface-variant dark:text-outline-variant leading-relaxed mb-6">
              Aktuální oznámení, plánované odstávky a zápisy ze schůzí.
            </p>
            <div className="inline-flex items-center text-primary dark:text-cyan-400 font-bold gap-2 group-hover:translate-x-1 transition-transform">
              Vstoupit do archivu
              <ArrowRight className="w-4 h-4" />
            </div>
          </Link>

          {/* Info Card */}
          <div className="bg-surface-container-high dark:bg-zinc-800 p-8 rounded-xl shadow-xl">
            <div className="flex justify-between items-start mb-12">
              <Info className="w-10 h-10 text-primary dark:text-cyan-400" />
            </div>
            <h3 className="text-2xl font-bold text-primary dark:text-white mb-2">Základní info</h3>
            <div className="space-y-3 mt-4">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-widest text-on-surface-variant dark:text-outline-variant font-bold">IČO</span>
                <span className="text-on-surface dark:text-white font-medium">234 45 823</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-widest text-on-surface-variant dark:text-outline-variant font-bold">Sídlo</span>
                <span className="text-on-surface dark:text-white font-medium">Strakoschova, Kutná Hora</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-widest text-on-surface-variant dark:text-outline-variant font-bold">Právní forma</span>
                <span className="text-on-surface dark:text-white font-medium">Bytové družstvo</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compact Info Strip - FIXED WHITE BOX ISSUE */}
      <section className="container mx-auto px-8 py-12">
        <div className="bg-surface-container-low dark:bg-zinc-800/50 rounded-xl p-8 flex flex-col md:flex-row items-center gap-8 border border-outline-variant/10">
          <div className="flex-1 min-w-0">
            <h2 className="text-2xl font-bold tracking-tight text-primary dark:text-white mb-3">Transparentní správa domu</h2>
            <p className="text-on-surface-variant dark:text-outline-variant leading-relaxed text-sm">
              Digitální dokumentace, přehledné hospodaření a vše důležité na jednom místě.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
            <Link 
              to="/zakladni-info" 
              className="inline-flex items-center gap-3 px-6 py-4 bg-primary/5 dark:bg-cyan-400/5 hover:bg-primary/10 dark:hover:bg-cyan-400/10 rounded-lg transition-all no-underline border border-primary/10 dark:border-cyan-400/10 group"
            >
              <CheckCircle2 className="w-6 h-6 text-primary dark:text-cyan-400 group-hover:scale-110 transition-transform" />
              <span className="font-bold text-primary dark:text-white text-sm">Stanovy online</span>
            </Link>
            <Link 
              to="/zakladni-info" 
              className="inline-flex items-center gap-3 px-6 py-4 bg-primary/5 dark:bg-cyan-400/5 hover:bg-primary/10 dark:hover:bg-cyan-400/10 rounded-lg transition-all no-underline border border-primary/10 dark:border-cyan-400/10 group"
            >
              <CreditCard className="w-6 h-6 text-primary dark:text-cyan-400 group-hover:scale-110 transition-transform" />
              <span className="font-bold text-primary dark:text-white text-sm">Fond oprav 2025</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="bg-surface-container-lowest dark:bg-zinc-950 py-20">
        <div className="container mx-auto px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="rounded-xl overflow-hidden shadow-2xl aspect-video bg-surface-container-highest dark:bg-zinc-900 relative group">
            <img 
              className="w-full h-full object-cover opacity-80 grayscale group-hover:grayscale-0 transition-all duration-700" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAyqiyUEgMZGV8MXat1xiVv67yKGS0MROnTFwaXcgmzSnNBYdzwEPrlAWlsSe91X-WZOlMGF4qB7IxhANHbC4INAmDDydchluXqgMhc3AfH2Yi5sx61s6anp26CXE17zILW06NDj25xm2-h4hvsgpbZr-G6PiXUt597i1BBxD3_Q74CU-VqpfW2zffvZ9QeV2cOwoAfpVZvcojsKk1Mpv75j1zGA8IjjgwJhd5djpVLid51VMO2Vf7sc8CBiwQPlejkb33eXyf3xPE"
              alt="Mapa lokality"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="bg-primary text-white p-4 rounded-full shadow-xl">
                <MapPin className="w-8 h-8" />
              </div>
            </div>
          </div>
          <div>
            <span className="text-[10px] font-bold text-on-surface-variant dark:text-outline-variant uppercase tracking-[0.2em] mb-4 block">Lokalita</span>
            <h2 className="text-3xl font-bold text-primary dark:text-white mb-6">Strakoschova, Kutná Hora</h2>
            <p className="text-on-surface-variant dark:text-outline-variant leading-relaxed mb-8">
              Nacházíme se v klidné rezidenční oblasti s výbornou dostupností do centra historického jádra města a veškerou občanskou vybaveností v bezprostřední blízkosti.
            </p>
            <button 
              onClick={() => window.open('https://maps.google.com/?q=Strakoschova,+Kutná+Hora', '_blank')}
              className="bg-primary text-on-primary px-8 py-4 rounded-md font-bold hover:shadow-lg transition-all active:scale-95 flex items-center gap-2"
            >
              Zobrazit na mapě
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
