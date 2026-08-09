import { useState } from 'react';
import AdhkarScreen from './screens/AdhkarScreen';
import HadithScreen from './screens/HadithScreen';
import HisnScreen from './screens/HisnScreen';
import { Shield, BookOpen, HeartHandshake } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'adhkar' | 'hadith' | 'hisn'>('adhkar');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between">
      {/* Header */}
      <header className="p-4 bg-slate-900 border-b border-slate-800 text-center sticky top-0 z-10 shadow-md">
        <h1 className="text-2xl font-bold text-emerald-400 font-['Amiri']">زاد المسلم</h1>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 max-w-xl mx-auto w-full mb-20">
        {activeTab === 'adhkar' && <AdhkarScreen />}
        {activeTab === 'hadith' && <HadithScreen />}
        {activeTab === 'hisn' && <HisnScreen />}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 flex justify-around py-3 z-20 shadow-lg">
        <button
          onClick={() => setActiveTab('adhkar')}
          className={`flex flex-col items-center gap-1 transition-colors ${
            activeTab === 'adhkar' ? 'text-emerald-400 font-bold' : 'text-slate-400'
          }`}
        >
          <Shield className="w-6 h-6" />
          <span className="text-xs">الأذكار</span>
        </button>

        <button
          onClick={() => setActiveTab('hadith')}
          className={`flex flex-col items-center gap-1 transition-colors ${
            activeTab === 'hadith' ? 'text-emerald-400 font-bold' : 'text-slate-400'
          }`}
        >
          <BookOpen className="w-6 h-6" />
          <span className="text-xs">الأحاديث</span>
        </button>

        <button
          onClick={() => setActiveTab('hisn')}
          className={`flex flex-col items-center gap-1 transition-colors ${
            activeTab === 'hisn' ? 'text-emerald-400 font-bold' : 'text-slate-400'
          }`}
        >
          <HeartHandshake className="w-6 h-6" />
          <span className="text-xs">حصن المسلم</span>
        </button>
      </nav>
    </div>
  );
}