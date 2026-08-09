import { hisnData } from '../data';
import { ShieldCheck, Copy } from 'lucide-react';

export default function HisnScreen() {
  return (
    <div className="space-y-4">
      {hisnData.map(item => (
        <div key={item.id} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-xs text-emerald-400 font-semibold">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" /> {item.title}
            </span>
            {item.reference && <span className="text-slate-400">{item.reference}</span>}
          </div>

          <p className="text-lg font-['Amiri'] leading-loose text-slate-100 text-justify">
            {item.text}
          </p>

          <div className="flex justify-end pt-2 border-t border-slate-800/60">
            <button
              onClick={() => {
                navigator.clipboard.writeText(item.text);
                alert('تم نسخ الدعاء');
              }}
              className="text-slate-400 hover:text-emerald-400 p-2 rounded-lg transition-colors"
              title="نسخ الدعاء"
            >
              <Copy className="w-5 h-5" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}