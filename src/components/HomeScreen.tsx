import React, { useState, useEffect } from 'react';
import { duas } from '../data';
import { Heart, BookOpen, BookText, Shield, RefreshCcw, Library, Moon } from 'lucide-react';
import { TabType, Dua } from '../types';

import quranImg from '../assets/images/quran_image_1786259161502.jpg';
import adhkarImg from '../assets/images/adhkar_image_1786259175951.jpg';
import hadithImg from '../assets/images/hadith_image_1786259188650.jpg';
import subhaImg from '../assets/images/subha_image_1786259201878.jpg';
import duaImg from '../assets/images/dua_image_1786259215200.jpg';
import hisnImg from '../assets/images/hisn_image_1786259228582.jpg';

interface HomeScreenProps {
  setActiveTab: (tab: TabType) => void;
}

export default function HomeScreen({ setActiveTab }: HomeScreenProps) {
  const [randomDua, setRandomDua] = useState<Dua | null>(null);
  const [hijriDate, setHijriDate] = useState<string>('');

  useEffect(() => {
    // Current date in Hijri
    const today = new Date();
    try {
      const hijri = new Intl.DateTimeFormat('ar-SA-u-ca-islamic', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }).format(today);
      setHijriDate(hijri);
    } catch (e) {
      console.error(e);
    }

    // Pick a random dua
    const randomIndex = Math.floor(Math.random() * duas.length);
    setRandomDua(duas[randomIndex]);
  }, []);

  const menuItems = [
    { 
      id: 'quran' as TabType, 
      label: 'المصحف', 
      icon: <BookOpen className="w-8 h-8 md:w-10 md:h-10 text-emerald-400" />, 
      image: quranImg,
      color: 'border-emerald-800/50' 
    },
    { 
      id: 'adhkar' as TabType, 
      label: 'الأذكار', 
      icon: <Shield className="w-8 h-8 md:w-10 md:h-10 text-blue-400" />, 
      image: adhkarImg,
      color: 'border-blue-800/50' 
    },
    { 
      id: 'hadith' as TabType, 
      label: 'الحديث', 
      icon: <BookText className="w-8 h-8 md:w-10 md:h-10 text-teal-400" />, 
      image: hadithImg,
      color: 'border-teal-800/50' 
    },
    { 
      id: 'subha' as TabType, 
      label: 'السبحة', 
      icon: <RefreshCcw className="w-8 h-8 md:w-10 md:h-10 text-amber-400" />, 
      image: subhaImg,
      color: 'border-amber-800/50' 
    },
    { 
      id: 'dua' as TabType, 
      label: 'الأدعية', 
      icon: <Heart className="w-8 h-8 md:w-10 md:h-10 text-rose-400" />, 
      image: duaImg,
      color: 'border-rose-800/50' 
    },
    { 
      id: 'hisn' as TabType, 
      label: 'حصن المسلم', 
      icon: <Library className="w-8 h-8 md:w-10 md:h-10 text-fuchsia-400" />, 
      image: hisnImg,
      color: 'border-fuchsia-800/50' 
    },
  ];

  return (
    <div className="w-full max-w-2xl mx-auto pb-24 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div className="bg-gradient-to-br from-emerald-600 to-teal-800 rounded-3xl p-6 md:p-8 shadow-md text-emerald-50 relative overflow-hidden flex flex-col items-center justify-center min-h-[160px]">
        <div className="absolute top-0 right-0 opacity-10">
          <Moon className="w-40 h-40 -mt-10 -mr-10" />
        </div>
        <div className="relative z-10 flex flex-col items-center text-center">
          <p className="text-emerald-200 text-sm md:text-base font-medium mb-2">تاريخ اليوم</p>
          <h2 className="text-3xl md:text-4xl font-bold font-amiri drop-shadow-sm">{hijriDate || 'جاري التحميل...'}</h2>
        </div>
      </div>

      {/* Main Grid View */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 px-2">
        {menuItems.map((link) => (
          <button
            key={link.id}
            onClick={() => setActiveTab(link.id)}
            className={`flex flex-col items-center justify-center p-4 sm:p-6 rounded-3xl transition-transform hover:-translate-y-1 group bg-slate-900 dark:bg-slate-800 shadow-sm hover:shadow-md border ${link.color} relative overflow-hidden h-36 md:h-44`}
          >
            <img 
              src={link.image} 
              alt={link.label} 
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-75 group-hover:scale-110 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent"></div>
            
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mb-3 transform transition-transform group-hover:scale-105 group-active:scale-95 bg-slate-950/50 backdrop-blur-sm border border-white/5">
                {link.icon}
              </div>
              <span className="text-base md:text-lg font-bold text-gray-100 dark:text-gray-100 drop-shadow-md">{link.label}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Dua of the Day (More compact) */}
      {randomDua && (
        <div className="bg-slate-900 dark:bg-slate-900 rounded-3xl p-5 md:p-6 shadow-sm border border-emerald-800/50 dark:border-emerald-800/50 mt-8 group cursor-pointer hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="absolute -left-4 -bottom-4 text-emerald-50 dark:text-emerald-100/10">
            <Heart className="w-32 h-32" />
          </div>
          <div className="relative z-10 flex flex-col">
            <div className="flex items-center gap-2 text-emerald-600 mb-3">
              <Heart className="w-5 h-5 fill-current" />
              <span className="font-bold text-sm">دعاء اليوم</span>
            </div>
            <p className="text-lg md:text-xl leading-relaxed font-amiri text-slate-200 dark:text-slate-200" style={{ direction: 'rtl' }}>
              {randomDua.text}
            </p>
          </div>
        </div>
      )}

    </div>
  );
}
