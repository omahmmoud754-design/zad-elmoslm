import React from 'react';
import { TabType } from '../types';
import { BookOpen, BookText, Shield, Heart, RefreshCcw, Home, Clock, Library } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export default function Layout({ children, activeTab, setActiveTab }: LayoutProps) {
  const tabs = [
    { id: 'home' as TabType, label: 'الرئيسية', icon: <Home className="w-6 h-6" /> },
    { id: 'quran' as TabType, label: 'المصحف', icon: <BookOpen className="w-6 h-6" /> },
    { id: 'hadith' as TabType, label: 'الأحاديث', icon: <BookText className="w-6 h-6" /> },
    { id: 'adhkar' as TabType, label: 'الأذكار', icon: <Shield className="w-6 h-6" /> },
    { id: 'dua' as TabType, label: 'الأدعية', icon: <Heart className="w-6 h-6" /> },
    { id: 'hisn' as TabType, label: 'حصن المسلم', icon: <Library className="w-6 h-6" /> },
    { id: 'subha' as TabType, label: 'السبحة', icon: <RefreshCcw className="w-6 h-6" /> },
  ];

  return (
    <div className="min-h-screen bg-slate-950 dark:bg-emerald-950 flex flex-col md:flex-row transition-colors duration-300" dir="rtl">
      
      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-slate-900 dark:bg-emerald-900 border-l border-slate-800 dark:border-emerald-800 shadow-sm fixed inset-y-0 right-0 z-20 print:hidden transition-colors duration-300">
        <div className="p-6 border-b border-slate-800 dark:border-emerald-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-emerald-50 font-bold text-xl">
              ي
            </div>
            <h1 className="text-xl font-bold text-emerald-100 dark:text-emerald-100">بوابة المسلم</h1>
          </div>
          <ThemeToggle />
        </div>
        
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all font-bold ${
                  isActive 
                    ? 'bg-emerald-950/50 text-emerald-700 dark:bg-emerald-800 dark:text-emerald-100' 
                    : 'text-gray-500 dark:text-emerald-400 hover:bg-slate-950 dark:hover:bg-emerald-800/50 hover:text-gray-100 dark:hover:text-emerald-100'
                }`}
              >
                <div className={`${isActive ? 'text-emerald-600 dark:text-emerald-200' : 'text-gray-400 dark:text-emerald-500'}`}>
                  {tab.icon}
                </div>
                {tab.label}
              </button>
            )
          })}
        </nav>
        
        <div className="p-4 border-t border-slate-800 dark:border-emerald-800 text-xs text-gray-400 dark:text-emerald-500 text-center">
          © {new Date().getFullYear()} بوابة المسلم
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 md:mr-64 p-4 md:p-8 min-h-screen">
        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between mb-6 bg-slate-900 dark:bg-emerald-900 p-4 rounded-2xl shadow-sm border border-slate-800 dark:border-emerald-800 transition-colors duration-300">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-emerald-50 font-bold text-lg">
              ي
            </div>
            <h1 className="text-lg font-bold text-emerald-100 dark:text-emerald-100">بوابة المسلم</h1>
          </div>
          <ThemeToggle />
        </header>
        
        {children}
      </main>

      {/* Bottom Navigation for Mobile */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-900 dark:bg-emerald-900 border-t border-slate-800 dark:border-emerald-800 flex justify-around items-center p-2 pb-safe shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.1)] z-50 rounded-t-2xl transition-colors duration-300">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center p-2 min-w-[64px] transition-colors rounded-xl ${
                isActive ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-400 dark:text-emerald-600 hover:text-gray-300 dark:hover:text-emerald-300'
              }`}
            >
              <div className={`mb-1 transition-transform ${isActive ? 'scale-110' : ''}`}>
                {tab.icon}
              </div>
              <span className={`text-[10px] font-bold ${isActive ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-500 dark:text-emerald-600'}`}>
                {tab.label}
              </span>
            </button>
          )
        })}
      </nav>
      
      <style>{`
        @supports (padding-bottom: env(safe-area-inset-bottom)) {
          .pb-safe {
            padding-bottom: calc(0.5rem + env(safe-area-inset-bottom));
          }
        }
      `}</style>
    </div>
  );
}
