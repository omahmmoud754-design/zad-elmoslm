import { useState } from 'react';
import { adhkarCategories } from '../data';
import { CheckCircle2, Circle, Copy } from 'lucide-react';

export default function AdhkarScreen() {
  const [activeCategory, setActiveCategory] = useState(adhkarCategories[0].id);
  const [counters, setCounters] = useState<Record<string, number>>({});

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

  return (
    <div className="space-y-4">
      {/* تبديل تصنيف الأذكار */}
      <div className="flex gap-2 pb-2">
        {adhkarCategories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${
              activeCategory === cat.id
                ? 'bg-emerald-600 text-white shadow-lg'
                : 'bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800'
            }`}
          >
            {cat.title}
          </button>
        ))}
      </div>

      {/* قائمة بطاقات الأذكار */}
      {currentCategory.items.map(dhikr => {
        const count = counters[dhikr.id] || 0;
        const isDone = count >= dhikr.count;

        return (
          <div
            key={dhikr.id}
            className={`p-5 rounded-2xl border transition-all ${
              isDone ? 'bg-emerald-950/20 border-emerald-500/30' : 'bg-slate-900 border-slate-800'
            }`}
          >
            <p className="text-xl font-['Amiri'] leading-loose text-slate-100 mb-4 text-justify">
              {dhikr.text}
            </p>
            <div className="flex items-center justify-between border-t border-slate-800 pt-3">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(dhikr.text);
                  alert('تم نسخ الذكر');
                }}
                className="text-slate-400 hover:text-emerald-400 p-2 rounded-lg transition-colors"
                title="نسخ الذكر"
              >
                <Copy className="w-5 h-5" />
              </button>

              <button
                onClick={() => handleTap(dhikr.id, dhikr.count)}
                disabled={isDone}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm transition-all active:scale-95 ${
                  isDone
                    ? 'bg-emerald-600 text-white cursor-default'
                    : 'bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-slate-700 shadow-md'
                }`}
              >
                {isDone ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                {isDone ? 'مكتمل' : `${count} / ${dhikr.count}`}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}