import { Heart, Share2, Copy } from 'lucide-react';
import { duas } from '../data';
import { motion } from 'motion/react';

export default function DuaScreen() {
  const handleShare = async (text: string) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'دعاء',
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

  return (
    <div className="w-full max-w-3xl mx-auto pb-24">
      <div className="w-full h-48 md:h-64 rounded-3xl overflow-hidden relative mb-8 shadow-sm group">
        <img src="https://images.unsplash.com/photo-1596704017254-9b121068fb29?q=80&w=1200&auto=format&fit=crop" alt="Dua" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" style={{ objectPosition: 'center 70%' }} referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-emerald-900/40 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 via-transparent to-transparent"></div>
        <div className="absolute top-0 right-0 p-8 text-emerald-50 w-full h-full flex flex-col justify-end text-right">
          <h2 className="text-3xl md:text-4xl font-bold font-amiri mb-2">الدعاء مخ العبادة</h2>
          <p className="text-emerald-100 text-lg font-cairo">وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-100 dark:text-gray-100 flex items-center gap-3">
            <Heart className="w-8 h-8 text-emerald-600" />
            الأدعية الإسلامية
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">أدعية من القرآن والسنة</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {duas.map((dua, index) => (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            key={dua.id} 
            className="bg-gradient-to-br from-emerald-800 to-emerald-950 rounded-2xl p-6 md:p-8 shadow-md relative overflow-hidden text-emerald-50"
          >
            {/* Decorative background element */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-slate-900 dark:bg-slate-900 opacity-5 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-emerald-500 opacity-20 rounded-full blur-2xl"></div>
            
            <p className="text-2xl md:text-3xl font-amiri leading-loose text-emerald-50 text-justify relative z-10 mb-6 drop-shadow-sm">
              "{dua.text}"
            </p>
            
            <div className="mt-auto border-t border-emerald-700/50 pt-4 flex items-center justify-between text-emerald-300 text-sm font-bold relative z-10">
              <span>{dua.source}</span>
              <div className="flex gap-2">
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText(dua.text);
                    alert('تم النسخ إلى الحافظة');
                  }}
                  className="p-2 hover:bg-emerald-700/50 rounded-full transition-colors flex items-center justify-center text-emerald-100 hover:text-emerald-50"
                  title="نسخ"
                >
                  <Copy className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => handleShare(dua.text)}
                  className="p-2 hover:bg-emerald-700/50 rounded-full transition-colors flex items-center justify-center text-emerald-100 hover:text-emerald-50"
                  title="مشاركة"
                >
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
