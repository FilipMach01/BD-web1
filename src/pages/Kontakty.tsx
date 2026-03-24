import React from 'react';
import { 
  Phone, 
  Mail, 
  Building2, 
  User, 
  Wrench, 
  CreditCard, 
  FileText, 
  Download,
  MapPin,
  Navigation,
  Clock
} from 'lucide-react';

export const Kontakty: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto pt-24 px-6 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="mb-16">
        <h1 className="text-5xl font-extrabold tracking-tight text-primary dark:text-white mb-4">Kontakty</h1>
        <p className="text-on-surface-variant dark:text-outline-variant text-lg max-w-2xl leading-relaxed">
          Jsme tu pro vás. Ať už řešíte technický problém, vyúčtování nebo potřebujete mluvit s vedením družstva, níže naleznete příslušné kontaktní osoby.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Primary Contacts & Emergency */}
        <div className="lg:col-span-8 space-y-12">
          {/* Emergency Section */}
          <section className="bg-primary text-on-primary rounded-xl p-8 relative overflow-hidden shadow-xl">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <AlertTriangle className="w-10 h-10 text-primary-fixed" />
                <h2 className="text-3xl font-bold tracking-tight">Havarijní služba 24/7</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/10">
                  <p className="text-sm font-bold uppercase tracking-widest opacity-80 mb-2">Instalatérství & Topení</p>
                  <a className="text-2xl font-extrabold hover:underline" href="tel:+420800123456">+420 800 123 456</a>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/10">
                  <p className="text-sm font-bold uppercase tracking-widest opacity-80 mb-2">Elektroinstalace</p>
                  <a className="text-2xl font-extrabold hover:underline" href="tel:+420800654321">+420 800 654 321</a>
                </div>
              </div>
              <p className="mt-6 text-sm italic opacity-90">Služba je určena výhradně pro řešení havárií ohrožujících majetek nebo zdraví obyvatel mimo pracovní dobu.</p>
            </div>
            <AlertTriangle className="absolute -right-20 -top-20 w-80 h-80 opacity-5" />
          </section>

          {/* Management & Administration */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Vedení */}
            <section className="bg-surface-container-low dark:bg-zinc-900 rounded-xl p-8 shadow-sm">
              <h3 className="text-xl font-bold text-primary dark:text-cyan-400 mb-6 flex items-center gap-2">
                <Building2 className="w-6 h-6" />
                Vedení
              </h3>
              <div className="space-y-8">
                <div className="group">
                  <h4 className="text-lg font-bold text-on-surface dark:text-white">Ing. Marek Mach</h4>
                  <p className="text-sm text-on-surface-variant dark:text-outline-variant mb-3">Předseda představenstva</p>
                </div>
                <div className="pt-4 border-t border-outline-variant/20">
                  <h4 className="text-lg font-bold text-on-surface dark:text-white">Veronika Páleníčková</h4>
                  <p className="text-sm text-on-surface-variant dark:text-outline-variant mb-3">Kontaktní osoba</p>
                  <div className="flex flex-col gap-2 text-sm">
                    <a className="text-primary dark:text-cyan-400 hover:underline flex items-center gap-2" href="mailto:v.palenickova@bdkutnahora.cz">
                      <Mail className="w-4 h-4" /> v.palenickova@bdkutnahora.cz
                    </a>
                    <a className="text-primary dark:text-cyan-400 hover:underline flex items-center gap-2" href="tel:+420731455329">
                      <Phone className="w-4 h-4" /> 731 455 329
                    </a>
                  </div>
                </div>
              </div>
            </section>

            {/* Správa Sections Stacked */}
            <div className="space-y-6">
              {/* Technická správa */}
              <section className="bg-surface-container-lowest dark:bg-zinc-900 rounded-xl p-8 border-l-4 border-secondary shadow-sm">
                <h3 className="text-lg font-bold text-on-surface dark:text-white mb-4 flex items-center gap-2">
                  <Wrench className="w-5 h-5 text-secondary" />
                  Technická správa
                </h3>
                <div>
                  <h4 className="font-bold text-on-surface dark:text-white">Petr Marek</h4>
                  <p className="text-sm text-on-surface-variant dark:text-outline-variant mb-3">Hlavní technik</p>
                  <a className="text-primary dark:text-cyan-400 font-medium hover:underline flex items-center gap-2" href="tel:+420777123456">
                    <Phone className="w-4 h-4" /> +420 777 123 456
                  </a>
                </div>
              </section>
              {/* Ekonomická správa */}
              <section className="bg-surface-container-lowest dark:bg-zinc-900 rounded-xl p-8 border-l-4 border-tertiary shadow-sm">
                <h3 className="text-lg font-bold text-on-surface dark:text-white mb-4 flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-tertiary" />
                  Ekonomická správa
                </h3>
                <div>
                  <h4 className="font-bold text-on-surface dark:text-white">Jana Králová</h4>
                  <p className="text-sm text-on-surface-variant dark:text-outline-variant mb-3">Účetní</p>
                  <a className="text-primary dark:text-cyan-400 font-medium hover:underline flex items-center gap-2" href="mailto:uctarna@bdkutnahora.cz">
                    <Mail className="w-4 h-4" /> uctarna@bdkutnahora.cz
                  </a>
                </div>
              </section>
            </div>
          </div>
        </div>

        {/* Right Column: Info & Location */}
        <aside className="lg:col-span-4 space-y-8">
          {/* Documents */}
          <section className="bg-surface-container-high dark:bg-zinc-800 p-8 rounded-xl shadow-sm">
            <h3 className="text-xl font-bold text-primary dark:text-cyan-400 mb-6 flex items-center gap-2">
              <FileText className="w-6 h-6" />
              Důležité dokumenty
            </h3>
            <div className="space-y-4">
              {[
                { name: 'Žádost o opravu', type: 'PDF' },
                { name: 'Evidenční list', type: 'PDF' },
                { name: 'Stanovy družstva', type: 'DOC' }
              ].map((doc) => (
                <a key={doc.name} className="flex justify-between items-center py-3 border-b border-outline-variant/30 group hover:text-primary dark:hover:text-cyan-400 transition-colors" href="#">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-on-surface-variant dark:text-outline-variant group-hover:text-primary dark:group-hover:text-cyan-400 transition-colors" />
                    <span className="font-medium text-sm">{doc.name}</span>
                  </div>
                  <Download className="w-4 h-4 text-on-surface-variant group-hover:translate-x-1 transition-transform" />
                </a>
              ))}
            </div>
            <div className="mt-8 p-4 bg-white/40 dark:bg-zinc-900/40 rounded-lg text-xs text-on-surface-variant dark:text-outline-variant leading-relaxed">
              Dokumenty jsou ve formátu PDF/DOC. Pro stažení klikněte na název souboru nebo ikonu.
            </div>
          </section>

          {/* Location Map */}
          <section className="bg-surface-container-lowest dark:bg-zinc-900 rounded-xl overflow-hidden shadow-lg border border-outline-variant/10">
            <div className="h-48 w-full bg-surface-dim dark:bg-zinc-800 relative group">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHIZf-_ea0ZMMR1GvD5-EffJlLLTkRDeEFjugAvEyueTG48IhLyyYfnul-Uc2IPm5Ak1aeGuQDLHiYY3XtbMoknvXWwSG8c8xYnOXbIQPjHfG-H8URK2F4q4ZTtB385jMIeSgOEMjj0mqUSe6papx8TKuWmasHUMyxVleSdFy5uqLQyvfFq1zZPYt_BG3xPCV_TENvE32Fm3qHMHyIBOHoRXbpiYby6jJo4nc0XmUU4LQxpFmiadf75UrAJIgp5cZ9AAPTFCYrHnM"
                alt="Mapa Kutné Hory" 
                className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 transition-all duration-700" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-primary text-white p-3 rounded-full shadow-xl animate-bounce">
                  <MapPin className="w-6 h-6" />
                </div>
              </div>
            </div>
            <div className="p-8">
              <h3 className="font-bold text-lg mb-2 text-on-surface dark:text-white">Sídlo družstva</h3>
              <p className="text-on-surface-variant dark:text-outline-variant text-sm mb-6">
                Strakoschova 123<br />
                284 01 Kutná Hora
              </p>
              <button 
                onClick={() => window.open('https://maps.google.com/maps/dir/?api=1&destination=Strakoschova,+Kutná+Hora', '_blank')}
                className="w-full py-3 bg-surface-container-highest dark:bg-zinc-800 text-on-surface dark:text-white font-bold rounded-md hover:bg-surface-dim dark:hover:bg-zinc-700 transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                <Navigation className="w-4 h-4" />
                Navigovat
              </button>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
};

const AlertTriangle = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
);
