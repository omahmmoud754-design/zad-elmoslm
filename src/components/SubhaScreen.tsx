import { useState, useEffect } from 'react';
import { RefreshCcw, RotateCcw, Target, Trophy } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const PHRASES = [
  'سُبْحَانَ اللَّهِ',
  'الْحَمْدُ لِلَّهِ',
  'لَا إِلَهَ إِلَّا اللَّهُ',
  'اللَّهُ أَكْبَرُ',
  'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
  'أَسْتَغْفِرُ اللَّهَ'
];

const PRESET_GOALS = [
  { value: 0, label: 'مفتوح' },
  { value: 33, label: '33' },
  { value: 100, label: '100' },
  { value: 1000, label: '1000' }
];

export default function SubhaScreen() {
  const [count, setCount] = useState(0);
  const [dailyTotal, setDailyTotal] = useState(0);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [tapEffect, setTapEffect] = useState(false);
  const [goal, setGoal] = useState<number>(33);
  const [goalReached, setGoalReached] = useState(false);

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    const savedTotal = localStorage.getItem(`daily_tasbeeh_${today}`);
    if (savedTotal) {
      setDailyTotal(parseInt(savedTotal, 10));
    }
  }, []);

  const handleTap = () => {
    const newCount = count + 1;
    setCount(newCount);
    
    setDailyTotal(prev => {
      const newTotal = prev + 1;
      const today = new Date().toISOString().split('T')[0];
      localStorage.setItem(`daily_tasbeeh_${today}`, newTotal.toString());
      return newTotal;
    });
    
    // Trigger animation
    setTapEffect(true);
    setTimeout(() => setTapEffect(false), 150);
    
    // Check goal
    const isGoalReached = goal > 0 && newCount % goal === 0;
    if (isGoalReached) {
      setGoalReached(true);
      setTimeout(() => setGoalReached(false), 800);
    }
    
    // Haptic feedback if supported
    if (window.navigator && window.navigator.vibrate) {
      if (isGoalReached) {
        window.navigator.vibrate([100, 50, 100]); // Strong vibration pattern
      } else {
        window.navigator.vibrate(50);
      }
    }
  };

  const handleReset = () => {
    setCount(0);
  };

  const nextPhrase = () => {
    setPhraseIndex((prev) => (prev + 1) % PHRASES.length);
    setCount(0);
  };

  return (
    <div className="w-full max-w-md mx-auto pb-24 flex flex-col items-center text-center mt-4">
      <div className="w-full h-48 md:h-56 rounded-3xl overflow-hidden relative mb-6 shadow-sm group">
        <img src="https://images.unsplash.com/photo-1597935258735-a131b782bd2d?q=80&w=1200&auto=format&fit=crop" alt="Tasbih" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" style={{ objectPosition: 'center 60%' }} referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-emerald-900/40 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 via-transparent to-transparent"></div>
        <div className="absolute top-0 right-0 p-8 text-emerald-50 w-full h-full flex flex-col justify-end text-left sm:text-right">
          <h2 className="text-2xl md:text-3xl font-bold font-amiri mb-2 text-right">السبحة الإلكترونية</h2>
          <p className="text-emerald-100 text-base font-cairo text-right">فاذكروني أذكركم</p>
        </div>
      </div>

      <div className="w-full bg-gradient-to-r from-emerald-900/50 to-teal-900/50 border border-emerald-800/50 rounded-2xl p-4 mb-8 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-800/50 p-2 rounded-full text-amber-400">
            <Trophy className="w-6 h-6" />
          </div>
          <div className="text-right">
            <p className="text-emerald-100 text-sm font-medium">إنجازك اليومي</p>
            <p className="text-gray-400 text-xs mt-0.5">استمر في ذكر الله</p>
          </div>
        </div>
        <div className="text-left">
          <span className="text-3xl font-bold text-emerald-400 tabular-nums">{dailyTotal}</span>
          <span className="text-emerald-100/50 text-xs mr-1">تسبيحة</span>
        </div>
      </div>

      <div className="bg-slate-900 dark:bg-slate-900 p-6 rounded-3xl w-full shadow-sm border border-slate-800 dark:border-slate-800 flex flex-col items-center relative overflow-hidden">
        
        {/* Goal Selection */}
        <div className="flex items-center justify-center gap-2 mb-8 bg-slate-950 dark:bg-slate-800/50 p-1.5 rounded-full border border-slate-800 dark:border-slate-700">
          <div className="flex items-center gap-1.5 px-3 border-l border-slate-800 dark:border-slate-700 text-gray-500 dark:text-gray-400">
            <Target className="w-4 h-4" />
            <span className="text-sm font-bold">الهدف</span>
          </div>
          <div className="flex gap-1">
            {PRESET_GOALS.map((preset) => (
              <button
                key={preset.value}
                onClick={() => setGoal(preset.value)}
                className={`py-1.5 px-3 rounded-full text-sm font-medium transition-colors ${
                  goal === preset.value
                    ? 'bg-emerald-600 text-emerald-50 shadow-sm'
                    : 'text-gray-300 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700/50'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Phrase selection */}
        <div className="w-full mb-8 relative">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={phraseIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-3xl md:text-4xl font-amiri text-emerald-200 font-bold mb-4 min-h-[60px] flex items-center justify-center"
            >
              {PHRASES[phraseIndex]}
            </motion.div>
          </AnimatePresence>
          <button 
            onClick={nextPhrase}
            className="flex items-center gap-2 mx-auto text-sm text-emerald-600 bg-emerald-950/50 px-4 py-2 rounded-full hover:bg-emerald-100 transition-colors"
          >
            <RefreshCcw className="w-4 h-4" />
            تغيير الذكر
          </button>
        </div>

        {/* Counter area */}
        <div className="relative mb-8">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleTap}
            className={`w-64 h-64 md:w-72 md:h-72 rounded-full shadow-xl flex items-center justify-center focus:outline-none transition-all duration-300 ${
              goalReached 
                ? 'bg-gradient-to-tr from-amber-500 to-yellow-300 shadow-amber-200/50 scale-105' 
                : 'bg-gradient-to-tr from-emerald-600 to-emerald-400 shadow-emerald-200/50'
            } ${tapEffect && !goalReached ? 'ring-8 ring-emerald-100 ring-opacity-50' : ''} ${
              goalReached ? 'ring-8 ring-amber-200 ring-opacity-50' : ''
            }`}
            style={{ WebkitTapHighlightColor: 'transparent' }}
          >
            <div className={`absolute inset-2 rounded-full border-4 border-slate-800/20 border-dashed animate-[spin_30s_linear_infinite] ${
              goalReached ? 'border-slate-800/50 animate-[spin_10s_linear_infinite]' : ''
            }`} />
            
            {goal > 0 && (
              <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none">
                <circle
                  cx="50"
                  cy="50"
                  r="48"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  className="text-emerald-50/10"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="48"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  className={goalReached ? "text-amber-100 drop-shadow-md transition-all duration-300" : "text-emerald-50/40 transition-all duration-300"}
                  strokeDasharray={`${2 * Math.PI * 48}`}
                  strokeDashoffset={2 * Math.PI * 48 * (1 - (count % goal || (count > 0 && count % goal === 0 ? goal : 0)) / goal)}
                />
              </svg>
            )}

            <div className="flex flex-col items-center z-10 relative">
              <span className={`text-7xl font-bold text-emerald-50 drop-shadow-md tabular-nums transition-transform ${goalReached ? 'scale-110' : ''}`}>{count}</span>
              {goal > 0 && (
                <span className="text-emerald-50/70 font-medium text-lg mt-2 tracking-widest tabular-nums">
                  {goal} / {count % goal || (count > 0 && count % goal === 0 ? goal : 0)}
                </span>
              )}
            </div>
          </motion.button>
        </div>

        {/* Info & Reset */}
        <div className="flex items-center justify-between w-full px-4 border-t border-slate-800 dark:border-slate-800 pt-6 mt-2">
          <div className="text-right">
            <p className="text-gray-400 text-sm">الورد الحالي</p>
            <p className="text-2xl font-bold text-gray-300 dark:text-gray-300 tabular-nums">{count}</p>
          </div>
          
          <button 
            onClick={handleReset}
            className="p-4 rounded-full bg-slate-950 dark:bg-slate-800/50 text-gray-500 dark:text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors"
            title="تصفير العداد"
          >
            <RotateCcw className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
