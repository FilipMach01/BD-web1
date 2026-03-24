import React, { useState } from 'react';
import { 
  PlusCircle, 
  LogOut, 
  Trash2, 
  Calendar, 
  Clock, 
  MapPin, 
  FileText, 
  Download,
  AlertCircle,
  Info,
  Bell,
  X,
  Send,
  ShieldCheck
} from 'lucide-react';
import { usePosts, Post } from '@/src/services/store';
import { useAuth } from '@/src/context/AuthContext';
import { cn } from '@/src/lib/utils';

export const Nastenka: React.FC = () => {
  const { posts, addPost, removePost } = usePosts();
  const { isLoggedIn, adminEmail, logout } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form state
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [type, setType] = useState<Post['type']>('info');
  const [icon, setIcon] = useState('Bell');
  const [attachment, setAttachment] = useState<{ name: string; size: string; data: string } | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      setAttachment({
        name: file.name,
        size: `${(file.size / 1024).toFixed(0)} KB`,
        data: base64String
      });
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) return;

    addPost({
      title,
      content,
      date: date || new Date().toLocaleDateString('cs-CZ', { day: 'numeric', month: 'long', year: 'numeric' }),
      time,
      icon,
      type,
      attachment
    });

    setIsModalOpen(false);
    setTitle('');
    setContent('');
    setDate('');
    setTime('');
    setType('info');
    setIcon('Bell');
    setAttachment(null);
  };

  const downloadFile = (fileData: string, fileName: string) => {
    const link = document.createElement('a');
    link.href = fileData;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Bell': return <Bell className="w-6 h-6" />;
      case 'AlertCircle': return <AlertCircle className="w-6 h-6" />;
      case 'Info': return <Info className="w-6 h-6" />;
      case 'Clock': return <Clock className="w-6 h-6" />;
      case 'MapPin': return <MapPin className="w-6 h-6" />;
      default: return <Bell className="w-6 h-6" />;
    }
  };

  const typeStyles = {
    urgent: { border: 'border-red-500', bg: 'bg-red-50', iconColor: 'text-red-600', badge: 'Důležité', badgeBg: 'bg-red-100 text-red-800' },
    info: { border: 'border-primary', bg: 'bg-blue-50/30', iconColor: 'text-primary', badge: 'Informace', badgeBg: 'bg-blue-50 text-blue-800' },
    notice: { border: 'border-secondary', bg: 'bg-indigo-50/30', iconColor: 'text-secondary', badge: 'Oznámení', badgeBg: 'bg-indigo-50 text-indigo-800' }
  };

  return (
    <div className="max-w-6xl mx-auto pt-24 px-6 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-5xl font-extrabold tracking-tight text-primary dark:text-primary mb-4">Digitální nástěnka</h1>
          <p className="text-on-surface-variant dark:text-on-surface/90 text-lg max-w-2xl leading-relaxed">
            Aktuální oznámení, termíny schůzí a důležité informace pro nájemníky.
          </p>
        </div>
        {!isLoggedIn && (
          <a href="/admin" className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-lg font-bold text-sm hover:opacity-90 transition-all no-underline shadow-lg">
            <AlertCircle className="w-4 h-4" />
            Přihlášení do administrace
          </a>
        )}
      </header>

      {isLoggedIn && (
        <div className="mb-12 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 dark:bg-green-800 rounded-lg">
              <ShieldCheckIcon className="w-6 h-6 text-green-700 dark:text-green-400" />
            </div>
            <div>
              <h3 className="font-bold text-green-900 dark:text-green-300 text-sm">Administrátorský režim</h3>
              <p className="text-green-700 dark:text-green-500 text-xs">Přihlášen jako {adminEmail}</p>
            </div>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-lg font-bold text-sm hover:opacity-90 transition-all shadow-md"
            >
              <PlusCircle className="w-4 h-4" />
              Nový příspěvek
            </button>
            <button 
              onClick={logout}
              className="flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-zinc-800 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-400 rounded-lg font-bold text-sm hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
            >
              <LogOut className="w-4 h-4" />
              Odhlásit
            </button>
          </div>
        </div>
      )}

      <div className="space-y-8">
        {posts.length > 0 ? (
          posts.map((post) => {
            const style = typeStyles[post.type];
            return (
              <section 
                key={post.id} 
                className={cn(
                  "bg-white dark:bg-zinc-900 p-8 rounded-xl shadow-sm border-l-4 relative overflow-hidden group transition-all hover:shadow-md",
                  style.border
                )}
              >
                {isLoggedIn && (
                  <button 
                    onClick={() => removePost(post.id)}
                    className="absolute top-4 right-4 p-2 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 text-red-600 dark:text-red-400 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                    title="Smazat příspěvek"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                )}
                <div className={cn("absolute top-4", isLoggedIn ? "right-16" : "right-4")}>
                  <span className={cn("px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest", style.badgeBg)}>
                    {style.badge}
                  </span>
                </div>
                <div className="flex flex-col md:flex-row items-start gap-6 mt-4">
                  <div className={cn("p-4 rounded-full flex-shrink-0", style.bg)}>
                    <div className={style.iconColor}>
                      {getIcon(post.icon)}
                    </div>
                  </div>
                  <div className="flex-grow">
                    <h2 className="text-2xl font-bold text-on-surface dark:text-white mb-2">{post.title}</h2>
                    <p className="text-on-surface-variant dark:text-on-surface/90 mb-4 leading-relaxed">{post.content}</p>
                    <div className="flex flex-wrap gap-6 text-sm font-medium mb-6 text-on-surface/70 dark:text-on-surface/70">
                      {post.date && (
                        <span className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 opacity-70" /> {post.date}
                        </span>
                      )}
                      {post.time && (
                        <span className="flex items-center gap-2">
                          <Clock className="w-4 h-4 opacity-70" /> {post.time}
                        </span>
                      )}
                      {post.location && (
                        <span className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 opacity-70" /> {post.location}
                        </span>
                      )}
                    </div>
                    {post.attachment && (
                      <div 
                        onClick={() => post.attachment?.data && downloadFile(post.attachment.data, post.attachment.name)}
                        className="flex items-center gap-4 p-4 rounded-lg bg-surface-container-low dark:bg-zinc-800 hover:bg-surface-container-high dark:hover:bg-zinc-700 transition-colors cursor-pointer max-w-md border border-outline-variant/30 group/file"
                      >
                        <div className="bg-white dark:bg-zinc-900 p-2 rounded shadow-sm text-primary dark:text-cyan-400">
                          <FileText className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-sm text-on-surface dark:text-white">{post.attachment.name}</h4>
                          <p className="text-[10px] text-on-surface-variant dark:text-outline-variant">{post.attachment.size}</p>
                        </div>
                        <Download className="w-4 h-4 text-outline-variant group-hover/file:text-primary dark:group-hover/file:text-cyan-400 transition-colors" />
                      </div>
                    )}
                  </div>
                </div>
              </section>
            );
          })
        ) : (
          <div className="text-center py-20 bg-surface-container-low dark:bg-zinc-900/50 rounded-2xl border-2 border-dashed border-outline-variant/30">
            <Bell className="w-16 h-16 mx-auto mb-4 text-outline-variant opacity-20" />
            <p className="text-lg font-medium text-on-surface-variant dark:text-outline-variant">Zatím žádné příspěvky</p>
            <p className="text-sm text-on-surface-variant/60 dark:text-outline-variant/40">Zde se budou zobrazovat důležitá oznámení.</p>
          </div>
        )}
      </div>

      {/* New Post Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
          <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl w-full max-w-lg relative overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-outline-variant/20 flex justify-between items-center bg-surface-container-low dark:bg-zinc-800">
              <h2 className="text-xl font-bold text-on-surface dark:text-white flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-primary dark:text-cyan-400" />
                Nový příspěvek
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-gray-200 dark:hover:bg-zinc-700 rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
              <div>
                <label className="block text-sm font-semibold text-on-surface-variant dark:text-outline-variant mb-1.5">Nadpis *</label>
                <input 
                  type="text" 
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Název oznámení" 
                  className="w-full px-4 py-3 bg-surface-container-high dark:bg-zinc-800 border-none rounded-lg focus:ring-2 focus:ring-primary text-on-surface dark:text-white" 
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-on-surface-variant dark:text-outline-variant mb-1.5">Obsah *</label>
                <textarea 
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={4} 
                  placeholder="Text oznámení..." 
                  className="w-full px-4 py-3 bg-surface-container-high dark:bg-zinc-800 border-none rounded-lg focus:ring-2 focus:ring-primary text-on-surface dark:text-white resize-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-on-surface-variant dark:text-outline-variant mb-1.5">Datum</label>
                  <input 
                    type="text" 
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    placeholder="např. 1. dubna 2025" 
                    className="w-full px-4 py-3 bg-surface-container-high dark:bg-zinc-800 border-none rounded-lg focus:ring-2 focus:ring-primary text-on-surface dark:text-white" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-on-surface-variant dark:text-outline-variant mb-1.5">Čas</label>
                  <input 
                    type="text" 
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    placeholder="např. 08:00 - 16:00" 
                    className="w-full px-4 py-3 bg-surface-container-high dark:bg-zinc-800 border-none rounded-lg focus:ring-2 focus:ring-primary text-on-surface dark:text-white" 
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-on-surface-variant dark:text-outline-variant mb-1.5">Typ příspěvku</label>
                <select 
                  value={type}
                  onChange={(e) => setType(e.target.value as Post['type'])}
                  className="w-full px-4 py-3 bg-surface-container-high dark:bg-zinc-800 border-none rounded-lg focus:ring-2 focus:ring-primary text-on-surface dark:text-white"
                >
                  <option value="info">Informace</option>
                  <option value="urgent">Důležité / Naléhavé</option>
                  <option value="notice">Oznámení</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-on-surface-variant dark:text-outline-variant mb-1.5">Ikona</label>
                <div className="flex flex-wrap gap-2">
                  {['Bell', 'AlertCircle', 'Info', 'Clock', 'MapPin'].map((iconName) => (
                    <button 
                      key={iconName}
                      type="button" 
                      onClick={() => setIcon(iconName)}
                      className={cn(
                        "p-3 rounded-lg border-2 transition-all",
                        icon === iconName 
                          ? "border-primary bg-primary/10 text-primary" 
                          : "border-outline-variant/20 text-on-surface-variant hover:border-primary/50"
                      )}
                    >
                      {getIcon(iconName)}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-on-surface-variant dark:text-outline-variant mb-1.5">Příloha (dokument)</label>
                <div className="flex items-center gap-3">
                  <label className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-surface-container-high dark:bg-zinc-800 border-2 border-dashed border-outline-variant/30 rounded-lg cursor-pointer hover:border-primary/50 transition-all">
                    <PlusCircle className="w-5 h-5 text-on-surface-variant" />
                    <span className="text-sm text-on-surface-variant font-medium">
                      {attachment ? attachment.name : 'Vybrat soubor...'}
                    </span>
                    <input 
                      type="file" 
                      className="hidden" 
                      onChange={handleFileChange}
                    />
                  </label>
                  {attachment && (
                    <button 
                      type="button"
                      onClick={() => setAttachment(null)}
                      className="p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>
              </div>
              <div className="pt-4 flex gap-3 justify-end">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 bg-surface-container-high dark:bg-zinc-800 text-on-surface-variant dark:text-outline-variant font-bold rounded-lg hover:bg-gray-200 dark:hover:bg-zinc-700 transition-all text-sm"
                >
                  Zrušit
                </button>
                <button 
                  type="submit"
                  className="px-6 py-2.5 bg-primary text-white font-bold rounded-lg hover:opacity-90 transition-all text-sm flex items-center gap-2 shadow-lg"
                >
                  <Send className="w-4 h-4" />
                  Publikovat
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const ShieldCheckIcon = ({ className }: { className?: string }) => (
  <ShieldCheck className={className} />
);
