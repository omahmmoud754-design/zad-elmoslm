import { useState } from 'react';
import { adhkarCategories } from '../data';
import { Shield, CheckCircle2, Circle, Share2, Copy } from 'lucide-react';
import { motion } from 'motion/react';

export default function AdhkarScreen() {
  const [activeCategory, setActiveCategory] = useState(adhkarCategories[0].id);
  const [counters, setCounters] = useState<Record<string, number>>({});

  const handleShare = async (text: string) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'ذكر',
          text: text,
        });
      } catch (err) {
        console.error('Share failed:', err);
      }
    } else {
      navigator.clipboard.writeText(text);
      alert('تم نسخ النص إلى الحافظة');
    }
  };

  const currentCategory = adhkarCategories.find(c => c.id === activeCategory)!;

  const handleTap = (id: string, maxCount: number) => {
    setCounters(prev => {
      const current = prev[id] || 0;
      if (current < maxCount) {
        return { ...prev, [id]: current + 1 };
      }
      return prev;
    });
  };

  const getProgress = (id: string, maxCount: number) => {
    return (counters[id] || 0) / maxCount * 100;
  };

  return (
    <div className="w-full max-w-3xl mx-auto pb-24">
      <div className="w-full h-48 md:h-64 rounded-3xl overflow-hidden relative mb-8 shadow-sm group">
        <img src="https://images.unsplash.com/photo-1519817650390-64d9f0469b9e?q=80&w=1200&auto=format&fit=crop" alt="Islamic art" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-emerald-900/30 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 via-transparent to-transparent"></div>
        <div className="absolute top-0 right-0 p-8 text-emerald-50 w-full h-full flex flex-col justify-end text-right">
          <h2 className="text-3xl md:text-4xl font-bold font-amiri mb-2">الأذكار</h2>
          <p className="text-emerald-100 text-lg font-cairo">ألا بذكر الله تطمئن القلوب</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-100 dark:text-gray-100 flex items-center gap-3">
            <Shield className="w-8 h-8 text-emerald-600" />
            الأذكار
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">حصن المسلم</p>
        </div>
      </div>

      {/* Categories Tabs */}
      <div className="flex overflow-x-auto pb-2 mb-6 gap-2 hide-scrollbar">
        {adhkarCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`whitespace-nowrap px-6 py-3 rounded-full text-sm font-bold transition-all ${
              activeCategory === cat.id 
                ? 'bg-emerald-600 text-emerald-50 shadow-md' 
                : 'bg-slate-900 dark:bg-slate-900 text-gray-300 dark:text-gray-400 border border-slate-800 hover:bg-slate-950 dark:bg-slate-800/50'
            }`}
          >
            {cat.title}
          </button>
        ))}
      </div>

      {/* Adhkar List */}
      <div className="space-y-4">
        {currentCategory.items.map((dhikr, index) => {
          const currentCount = counters[dhikr.id] || 0;
          const isComplete = currentCount >= dhikr.count;

          return (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              key={dhikr.id} 
              className={`bg-slate-900 dark:bg-slate-900 rounded-2xl p-5 md:p-8 border overflow-hidden relative transition-colors ${isComplete ? 'border-emerald-200 bg-emerald-950/50/30' : 'border-slate-800 dark:border-slate-800 shadow-sm'}`}
            >
              {/* Progress bar background */}
              {!isComplete && (
                <div 
                  className="absolute bottom-0 left-0 h-1 bg-emerald-500 transition-all duration-300 ease-out" 
                  style={{ width: `${getProgress(dhikr.id, dhikr.count)}%` }}
                />
              )}

              <div className="text-xl md:text-3xl font-amiri leading-loose text-gray-200 dark:text-gray-200 mb-6 text-justify">
                {dhikr.text}
              </div>
              
              <div className="flex items-center justify-between pt-4 border-t border-slate-800 dark:border-slate-800">
                <div className="flex items-center gap-4">
                  <div className="text-gray-500 dark:text-gray-400 text-sm">
                    التكرار: {dhikr.count}
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText(dhikr.text);
                        alert('تم النسخ إلى الحافظة');
                      }}
                      className="p-2 text-gray-400 hover:text-emerald-600 hover:bg-emerald-950/50 rounded-full transition-colors flex items-center justify-center"
                      title="نسخ"
                    >
                      <Copy className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={() => handleShare(dhikr.text)}
                      className="p-2 text-gray-400 hover:text-emerald-600 hover:bg-emerald-950/50 rounded-full transition-colors flex items-center justify-center"
                      title="مشاركة"
                    >
                      <Share2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                
                <button
                  onClick={() => handleTap(dhikr.id, dhikr.count)}
                  disabled={isComplete}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-bold transition-all active:scale-95 text-emerald-50 ${
                    isComplete 
                      ? 'bg-emerald-500 cursor-default' 
                      : 'bg-slate-800 hover:bg-slate-700 shadow-lg shadow-slate-200'
                  }`}
                >
                  {isComplete ? (
                    <>
                      <CheckCircle2 className="w-5 h-5" />
                      مكتمل
                    </>
                  ) : (
                    <>
                      <Circle className="w-5 h-5 opacity-50" />
                      {currentCount} / {dhikr.count}
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
