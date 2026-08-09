import React, { useState, useEffect } from 'react';
import { hisnData } from '../data';
import { HisnItem } from '../types';
import { Library, Search, Star, Bookmark, Share2, Copy } from 'lucide-react';

export default function HisnScreen() {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<'all' | 'favorites'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('الكل');

  const handleShare = async (title: string, text: string) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text,
        });
      } catch (err) {
        console.error('Share failed:', err);
      }
    } else {
      navigator.clipboard.writeText(text);
      alert('تم نسخ النص إلى الحافظة');
    }
  };

  useEffect(() => {
    const saved = localStorage.getItem('hisnFavorites');
    if (saved) {
      try {
        setFavorites(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const toggleFavorite = (id: string) => {
    const updated = favorites.includes(id) 
      ? favorites.filter(fid => fid !== id) 
      : [...favorites, id];
    setFavorites(updated);
    localStorage.setItem('hisnFavorites', JSON.stringify(updated));
  };

  const categories = ['الكل', ...Array.from(new Set(hisnData.map(item => item.category)))];

  const filteredData = hisnData.filter(item => {
    const matchesTab = activeTab === 'all' || (activeTab === 'favorites' && favorites.includes(item.id));
    const matchesCategory = selectedCategory === 'الكل' || item.category === selectedCategory;
    const matchesSearch = item.title.includes(searchQuery) || item.text.includes(searchQuery);
    return matchesTab && matchesCategory && matchesSearch;
  });

  return (
    <div className="w-full max-w-4xl mx-auto pb-24 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="w-full h-48 md:h-64 rounded-3xl overflow-hidden relative mb-8 shadow-sm group">
        <img src="https://images.unsplash.com/photo-1542816417-0983c9c9ad53?q=80&w=1200&auto=format&fit=crop" alt="Blue Mosque" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-emerald-900/40 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 via-transparent to-transparent"></div>
        <div className="absolute top-0 right-0 p-8 text-emerald-50 w-full h-full flex flex-col justify-end text-right">
          <h2 className="text-3xl md:text-4xl font-bold font-amiri mb-2">حصن المسلم</h2>
          <p className="text-emerald-100 text-lg font-cairo">من أذكار الكتاب والسنة</p>
        </div>
      </div>

      <div className="flex items-center gap-3 mb-8 px-2">
        <div className="w-12 h-12 bg-fuchsia-100 rounded-xl flex items-center justify-center text-fuchsia-600">
          <Library className="w-6 h-6" />
        </div>
        <h1 className="text-3xl font-bold text-gray-200 dark:text-gray-200 font-amiri">حصن المسلم</h1>
      </div>

      <div className="bg-slate-900 dark:bg-slate-900 rounded-2xl shadow-sm border border-fuchsia-800/50 p-6 mb-8">
        {/* Search and Tabs */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-grow">
            <Search className="w-5 h-5 absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="ابحث في الأذكار..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 dark:bg-slate-800/50 border-transparent focus:border-fuchsia-300 focus:ring-2 focus:ring-fuchsia-100 rounded-xl py-3 pr-12 pl-4 outline-none transition-all"
            />
          </div>
          <div className="flex bg-gray-100 rounded-xl p-1 shrink-0">
            <button 
              onClick={() => setActiveTab('all')}
              className={`flex-1 md:flex-none px-6 py-2 rounded-lg font-medium transition-all ${activeTab === 'all' ? 'bg-slate-900 dark:bg-slate-900 text-fuchsia-700 shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-300 dark:text-gray-300'}`}
            >
              الكل
            </button>
            <button 
              onClick={() => setActiveTab('favorites')}
              className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-2 rounded-lg font-medium transition-all ${activeTab === 'favorites' ? 'bg-fuchsia-950/50 text-fuchsia-700 shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-300 dark:text-gray-300'}`}
            >
              <Star className={`w-4 h-4 ${activeTab === 'favorites' ? 'fill-fuchsia-700' : ''}`} />
              المفضلة
            </button>
          </div>
        </div>

        {/* Categories */}
        {activeTab === 'all' && (
          <div className="flex overflow-x-auto pb-4 gap-2 scrollbar-none">
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`whitespace-nowrap px-4 py-2 rounded-full font-medium transition-colors ${selectedCategory === cat ? 'bg-fuchsia-600 text-emerald-50 shadow-sm' : 'bg-slate-950 dark:bg-slate-800/50 text-gray-300 dark:text-gray-400 hover:bg-fuchsia-950/50 hover:text-fuchsia-700 border border-slate-800 dark:border-slate-800'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* List */}
      <div className="space-y-4">
        {filteredData.length > 0 ? (
          filteredData.map(item => (
            <div key={item.id} className="bg-slate-900 dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-fuchsia-50 relative group">
              <button 
                onClick={() => toggleFavorite(item.id)}
                className={`absolute top-6 left-6 p-2 rounded-full transition-colors ${favorites.includes(item.id) ? 'bg-fuchsia-950/50 text-fuchsia-600' : 'bg-slate-950 dark:bg-slate-800/50 text-gray-400 hover:text-fuchsia-500'}`}
              >
                <Bookmark className={`w-5 h-5 ${favorites.includes(item.id) ? 'fill-fuchsia-600' : ''}`} />
              </button>
              
              <div className="mb-4 pr-2">
                <span className="inline-block bg-fuchsia-100 text-fuchsia-800 text-xs font-bold px-3 py-1 rounded-full mb-3">
                  {item.category}
                </span>
                <h3 className="text-xl font-bold text-gray-200 dark:text-gray-200 mb-4">{item.title}</h3>
              </div>
              
              <p className="text-2xl leading-relaxed font-amiri text-fuchsia-950 mb-6 text-justify" style={{ direction: 'rtl' }}>
                {item.text}
              </p>
              
              {item.reference && (
                <div className="flex items-center justify-between mt-4 text-sm text-gray-500 dark:text-gray-400 font-cairo">
                  <span>المرجع: {item.reference}</span>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText(item.text);
                        alert('تم النسخ إلى الحافظة');
                      }}
                      className="p-2 text-gray-400 hover:text-fuchsia-600 hover:bg-fuchsia-950/50 rounded-full transition-colors flex items-center justify-center"
                      title="نسخ"
                    >
                      <Copy className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={() => handleShare(item.title, item.text)}
                      className="p-2 text-gray-400 hover:text-fuchsia-600 hover:bg-fuchsia-950/50 rounded-full transition-colors flex items-center justify-center"
                      title="مشاركة"
                    >
                      <Share2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              )}
              {!item.reference && (
                <div className="flex justify-end mt-4 gap-2">
                  <button 
                    onClick={() => {
                      navigator.clipboard.writeText(item.text);
                      alert('تم النسخ إلى الحافظة');
                    }}
                    className="p-2 text-gray-400 hover:text-fuchsia-600 hover:bg-fuchsia-950/50 rounded-full transition-colors flex items-center justify-center"
                    title="نسخ"
                  >
                    <Copy className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={() => handleShare(item.title, item.text)}
                    className="p-2 text-gray-400 hover:text-fuchsia-600 hover:bg-fuchsia-950/50 rounded-full transition-colors flex items-center justify-center"
                    title="مشاركة"
                  >
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="text-center py-20">
            <Library className="w-16 h-16 text-gray-200 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-400 mb-2">لا توجد أذكار مطابقة</h3>
            <p className="text-gray-500 dark:text-gray-400">حاول البحث بكلمات مختلفة أو تغيير التصنيف.</p>
          </div>
        )}
      </div>
    </div>
  );
}
