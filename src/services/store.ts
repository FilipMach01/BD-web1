import React, { useState, useEffect } from 'react';

export interface Post {
  id: string;
  title: string;
  content: string;
  date: string;
  time?: string;
  location?: string;
  icon: string;
  type: 'urgent' | 'info' | 'notice';
  attachment?: { name: string; size: string; data?: string } | null;
}

const DEFAULT_POSTS: Post[] = [
  {
    id: 'post-1',
    title: 'Odstávka vody - Strakoschova 123',
    content: 'Informujeme nájemníky o plánované odstávce teplé a studené vody z důvodu havarijní opravy hlavního uzávěru.',
    date: '15. března 2025',
    time: '08:00 - 16:00',
    icon: 'Droplets',
    type: 'urgent',
    attachment: { name: 'Plán opravy a zákres.pdf', size: '840 KB' }
  },
  {
    id: 'post-2',
    title: 'Modernizace osvětlení společných prostor',
    content: 'V průběhu příštího týdne dojde k výměně stávajících svítidel v chodbách za úsporné LED panely s pohybovými senzory. Prosíme o strpení zvýšeného pohybu řemeslníků.',
    date: '22. - 26. března 2025',
    time: '',
    icon: 'Lightbulb',
    type: 'info',
    attachment: { name: 'Harmonogram_praci.docx', size: '1.2 MB' }
  },
  {
    id: 'post-3',
    title: 'Přistavení kontejneru na objemný odpad',
    content: 'Město Kutná Hora zajistilo přistavení velkoobjemového kontejneru pro jarní úklid sklepů a domácností. Kontejner bude umístěn u zadního vchodu do objektu.',
    date: '5. dubna 2025',
    time: '',
    location: 'Strakoschova - parkoviště',
    icon: 'Trash2',
    type: 'notice',
    attachment: { name: 'Seznam_povolenych_odpadu.pdf', size: '320 KB' }
  }
];

export const usePosts = () => {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('bd_nastenka_posts');
    if (stored) {
      setPosts(JSON.parse(stored));
    } else {
      setPosts(DEFAULT_POSTS);
      localStorage.setItem('bd_nastenka_posts', JSON.stringify(DEFAULT_POSTS));
    }
  }, []);

  const addPost = (post: Omit<Post, 'id'>) => {
    const newPost = { ...post, id: 'post-' + Date.now() };
    const updatedPosts = [newPost, ...posts];
    setPosts(updatedPosts);
    localStorage.setItem('bd_nastenka_posts', JSON.stringify(updatedPosts));
  };

  const removePost = (id: string) => {
    const updatedPosts = posts.filter(p => p.id !== id);
    setPosts(updatedPosts);
    localStorage.setItem('bd_nastenka_posts', JSON.stringify(updatedPosts));
  };

  return { posts, addPost, removePost };
};

export const useAuth = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [adminEmail, setAdminEmail] = useState('');

  useEffect(() => {
    const logged = localStorage.getItem('bd_admin_logged') === 'true';
    const email = localStorage.getItem('bd_admin_email') || '';
    setIsLoggedIn(logged);
    setAdminEmail(email);
  }, []);

  const login = (email: string, pass: string) => {
    if (email === 'admin@bdkutnahora.cz' && pass === 'admin123') {
      localStorage.setItem('bd_admin_logged', 'true');
      localStorage.setItem('bd_admin_email', email);
      setIsLoggedIn(true);
      setAdminEmail(email);
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem('bd_admin_logged');
    localStorage.removeItem('bd_admin_email');
    setIsLoggedIn(false);
    setAdminEmail('');
  };

  return { isLoggedIn, adminEmail, login, logout };
};
