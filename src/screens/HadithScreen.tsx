import { hadiths } from '../data';
import { BookOpen, Copy } from 'lucide-react';

export default function HadithScreen() {
  return (
    <div className="space-y-4">
      {hadiths.map(h => (
        <div key={h.id} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-xs text-emerald-400 font-semibold">
            <span className="flex items-center gap-1.5">
              <BookOpen className="w-4 h-4" /> {h.book}
            </span>
            <span>عن {h.narrator}</span>
          </div>

          <p className="text-lg font-['Amiri'] leading-loose text-slate-100 text-justify">
            {h.text}
          </p>

          <div className="flex justify-end pt-2 border-t border-slate-800/60">
            <button
              onClick={() => {
                navigator.clipboard.writeText(h.text);
                alert('تم نسخ الحديث');
              }}
              className="text-slate-400 hover:text-emerald-400 p-2 rounded-lg transition-colors"
              title="نسخ الحديث"
            >
              <Copy className="w-5 h-5" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}