import React, { useState, useEffect, useRef } from 'react';
import { SurahOverview, SurahDetails, Ayah } from '../types';
import { BookOpen, Search, ArrowRight, Loader2, Play, Pause, X, Music, Headphones } from 'lucide-react';

let cachedSurahs: SurahOverview[] = [];
let cachedSurahDetails: Record<number, SurahDetails> = {};
let cachedSurahTafseer: Record<number, SurahDetails> = {};

const RECITERS = [
  {
    id: 'alafasy',
    name: 'مشاري العفاسي',
    surahUrl: 'https://server8.mp3quran.net/afs',
    ayahNetworkUrl: '128/ar.alafasy'
  },
  {
    id: 'abdulbasit',
    name: 'عبد الباسط عبد الصمد',
    surahUrl: 'https://server7.mp3quran.net/basit',
    ayahNetworkUrl: '192/ar.abdulbasitmurattal'
  },
  {
    id: 'husary',
    name: 'محمود خليل الحصري',
    surahUrl: 'https://server13.mp3quran.net/husr',
    ayahNetworkUrl: '128/ar.husary'
  },
  {
    id: 'maher',
    name: 'ماهر المعيقلي',
    surahUrl: 'https://server12.mp3quran.net/maher',
    ayahNetworkUrl: '128/ar.mahermuaiqly'
  },
  {
    id: 'shatri',
    name: 'أبو بكر الشاطري',
    surahUrl: 'https://server11.mp3quran.net/shatri',
    ayahNetworkUrl: '128/ar.shaatree'
  }
];

export default function QuranScreen() {
  const [surahs, setSurahs] = useState<SurahOverview[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSurah, setSelectedSurah] = useState<SurahDetails | null>(null);
  const [surahLoading, setSurahLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [selectedReciterId, setSelectedReciterId] = useState<string>('alafasy');

  const [isPlayingSurah, setIsPlayingSurah] = useState(false);
  const [isAudioLoading, setIsAudioLoading] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const [playingAyahId, setPlayingAyahId] = useState<number | null>(null);
  const ayahAudioRef = useRef<HTMLAudioElement>(null);

  const [error, setError] = useState<string | null>(null);

  // Tafseer state
  const [tafseerModalOpen, setTafseerModalOpen] = useState(false);
  const [tafseerLoading, setTafseerLoading] = useState(false);
  const [tafseerText, setTafseerText] = useState('');
  const [tafseerAyahInfo, setTafseerAyahInfo] = useState<{ numberInSurah: number, text: string } | null>(null);
  const longPressTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (cachedSurahs.length > 0) {
      setSurahs(cachedSurahs);
      setLoading(false);
      return;
    }
    fetch('https://api.alquran.cloud/v1/surah')
      .then((res) => res.json())
      .then((data) => {
        cachedSurahs = data.data;
        setSurahs(data.data);
        setLoading(false);
        setError(null);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
        setError('عذراً، تعذر جلب قائمة السور. يرجى المحاولة لاحقاً.');
      });
  }, []);

  const loadSurah = (number: number) => {
    setSurahLoading(true);
    setIsPlayingSurah(false);
    setPlayingAyahId(null);
    setError(null);
    if (audioRef.current) {
      audioRef.current.pause();
    }
    if (ayahAudioRef.current) {
      ayahAudioRef.current.pause();
    }
    
    // Fetch surah text without needing individual audio files
    if (cachedSurahDetails[number]) {
      setSelectedSurah(cachedSurahDetails[number]);
      setSurahLoading(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    fetch(`https://api.alquran.cloud/v1/surah/${number}`)
      .then((res) => res.json())
      .then((data) => {
        cachedSurahDetails[number] = data.data;
        setSelectedSurah(data.data);
        setSurahLoading(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      })
      .catch((err) => {
        console.error(err);
        setSurahLoading(false);
        alert('حدث خطأ أثناء جلب السورة.');
      });
  };

  const selectedReciter = RECITERS.find(r => r.id === selectedReciterId) || RECITERS[0];

  const getSurahAudioUrl = (number: number) => {
    const paddedNumber = String(number).padStart(3, '0');
    return `${selectedReciter.surahUrl}/${paddedNumber}.mp3`;
  };

  const getAyahAudioUrl = (ayahNumber: number) => {
    return `https://cdn.islamic.network/quran/audio/${selectedReciter.ayahNetworkUrl}/${ayahNumber}.mp3`;
  };

  const handleAyahLongPress = (ayah: Ayah) => {
    setTafseerAyahInfo({ numberInSurah: ayah.numberInSurah, text: ayah.text });
    setTafseerModalOpen(true);
    setTafseerLoading(true);
    setTafseerText('');
    
    if (window.navigator && window.navigator.vibrate) {
      window.navigator.vibrate(50);
    }

    const surahId = selectedSurah?.number;
    if (!surahId) return;

    if (cachedSurahTafseer[surahId]) {
      const tafseer = cachedSurahTafseer[surahId].ayahs.find((a: any) => a.numberInSurah === ayah.numberInSurah);
      setTafseerText(tafseer?.text || 'تعذر جلب التفسير');
      setTafseerLoading(false);
      return;
    }

    fetch(`https://api.alquran.cloud/v1/surah/${surahId}/ar.muyassar`)
      .then(res => res.json())
      .then(data => {
        cachedSurahTafseer[surahId] = data.data;
        const tafseer = data.data.ayahs.find((a: any) => a.numberInSurah === ayah.numberInSurah);
        setTafseerText(tafseer?.text || 'تعذر جلب التفسير');
        setTafseerLoading(false);
      })
      .catch(() => {
        setTafseerText('حدث خطأ أثناء جلب التفسير. يرجى المحاولة مرة أخرى.');
        setTafseerLoading(false);
      });
  };

  const handlePointerDown = (ayah: Ayah, event: React.PointerEvent) => {
    // Disable long press for mouse interactions (computer)
    if (event.pointerType === 'mouse') return;

    if (longPressTimerRef.current) clearTimeout(longPressTimerRef.current);
    longPressTimerRef.current = setTimeout(() => {
      handleAyahLongPress(ayah);
      longPressTimerRef.current = null;
    }, 600);
  };

  const handlePointerUp = (ayah: Ayah, event: React.PointerEvent) => {
    // For mouse clicks, trigger immediately
    if (event.pointerType === 'mouse') {
      event.preventDefault();
      if (isPlayingSurah) {
        setIsPlayingSurah(false);
        audioRef.current?.pause();
      }
      if (playingAyahId === ayah.number) {
        setPlayingAyahId(null);
        ayahAudioRef.current?.pause();
      } else {
        setPlayingAyahId(ayah.number);
      }
      return;
    }

    if (longPressTimerRef.current) {
      // It was a short click
      clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
      
      // Handle the normal click (audio playback)
      event.preventDefault();
      if (isPlayingSurah) {
        setIsPlayingSurah(false);
        audioRef.current?.pause();
      }
      if (playingAyahId === ayah.number) {
        setPlayingAyahId(null);
        ayahAudioRef.current?.pause();
      } else {
        setPlayingAyahId(ayah.number);
      }
    }
  };

  const handlePointerCancel = () => {
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
  };

  const togglePlaySurah = () => {
    if (!audioRef.current || !selectedSurah) return;
    
    if (isPlayingSurah) {
      audioRef.current.pause();
      setIsPlayingSurah(false);
    } else {
      // Stop ayah playback if playing
      setPlayingAyahId(null);
      if (ayahAudioRef.current) ayahAudioRef.current.pause();

      setIsAudioLoading(true);
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.then(() => {
          setIsPlayingSurah(true);
        }).catch((err) => {
          console.warn("Playback interrupted:", err);
          setIsPlayingSurah(false);
          setIsAudioLoading(false);
        });
      } else {
        setIsPlayingSurah(true);
      }
    }
  };

  const filteredSurahs = surahs.filter((s) => 
    s.name.includes(searchQuery) || s.englishName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (selectedSurah) {
    return (
      <div className="w-full max-w-4xl mx-auto pb-24">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
          <button 
            onClick={() => {
              if (audioRef.current) {
                audioRef.current.pause();
              }
              if (ayahAudioRef.current) {
                ayahAudioRef.current.pause();
              }
              setIsPlayingSurah(false);
              setPlayingAyahId(null);
              setSelectedSurah(null);
            }}
            className="flex items-center gap-2 text-emerald-700 hover:text-emerald-200 transition-colors bg-emerald-950/50 dark:bg-emerald-900/30 dark:text-emerald-300 dark:hover:text-emerald-200 px-4 py-2 rounded-full font-medium"
          >
            <ArrowRight className="w-5 h-5" />
            العودة للقائمة
          </button>
          
          <div className="flex items-center gap-2 bg-slate-900 dark:bg-slate-900 border border-slate-800 dark:border-slate-800 rounded-full px-3 py-1.5 shadow-sm">
            <Headphones className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <select
              value={selectedReciterId}
              onChange={(e) => {
                setSelectedReciterId(e.target.value);
                // Pause current playing audio
                if (isPlayingSurah) {
                  audioRef.current?.pause();
                  setIsPlayingSurah(false);
                }
                if (playingAyahId !== null) {
                  ayahAudioRef.current?.pause();
                  setPlayingAyahId(null);
                }
              }}
              className="bg-transparent border-none text-sm font-medium text-gray-300 dark:text-gray-300 focus:ring-0 cursor-pointer outline-none w-48"
            >
              {RECITERS.map(r => (
                <option key={r.id} value={r.id}>{r.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="bg-slate-900 dark:bg-slate-900 rounded-2xl shadow-sm border border-emerald-800/50 dark:border-emerald-800/50 p-6 md:p-10 text-center relative">
          
          <div className="flex flex-col items-center mb-8 gap-4">
            <h2 className="text-3xl md:text-5xl font-amiri text-emerald-200">{selectedSurah.name}</h2>
            
            <button
              onClick={togglePlaySurah}
              className={`flex items-center gap-3 px-6 py-3 rounded-full font-bold transition-all shadow-md ${
                isPlayingSurah 
                  ? 'bg-red-50 text-red-600 border border-red-200 hover:bg-red-100'
                  : 'bg-emerald-600 text-emerald-50 hover:bg-emerald-700 hover:shadow-lg'
              }`}
            >
              {isAudioLoading && !isPlayingSurah ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : isPlayingSurah ? (
                <Pause className="w-5 h-5 fill-current" />
              ) : (
                <Play className="w-5 h-5 fill-current" />
              )}
              {isAudioLoading && !isPlayingSurah ? 'جاري التحميل...' : isPlayingSurah ? 'إيقاف التلاوة' : `استماع للسورة (${selectedReciter.name.split(' ')[0]})`}
            </button>
          </div>
          
          <p className="text-gray-500 dark:text-gray-400 mb-8">{selectedSurah.revelationType === 'Meccan' ? 'مكية' : 'مدنية'} • آياتها {selectedSurah.numberOfAyahs}</p>
          
          {selectedSurah.number !== 1 && selectedSurah.number !== 9 && (
            <div className="text-2xl md:text-4xl font-amiri text-emerald-700 mb-10 pb-6 border-b border-slate-800 dark:border-slate-800">
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </div>
          )}

          <div className="text-2xl md:text-4xl leading-loose font-amiri text-gray-200 dark:text-gray-200 text-justify" style={{ direction: 'rtl' }}>
            {selectedSurah.ayahs.map((ayah) => {
              // Remove Bismillah from the first ayah text if it's there
              let text = ayah.text;
              if (ayah.numberInSurah === 1 && selectedSurah.number !== 1 && text.startsWith('بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ')) {
                text = text.replace('بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ', '');
              }
              
              const isPlaying = ayah.number === playingAyahId;

              return (
                <span 
                  key={ayah.number} 
                  onPointerDown={(e) => handlePointerDown(ayah, e)}
                  onPointerUp={(e) => handlePointerUp(ayah, e)}
                  onPointerCancel={handlePointerCancel}
                  onPointerLeave={handlePointerCancel}
                  className={`inline font-amiri cursor-pointer transition-colors px-1 rounded-lg select-none ${isPlaying ? 'bg-emerald-100 text-emerald-200 dark:bg-emerald-900/40 dark:text-emerald-100' : 'hover:bg-slate-950 dark:hover:bg-slate-800/50'}`}
                  title="انقر للاستماع للآية، أو اضغط مطولاً للتفسير"
                >
                  {text} <span className="text-emerald-600 mx-1 text-xl md:text-2xl outline-none select-none pointer-events-none">﴿{ayah.numberInSurah}﴾</span>
                </span>
              );
            })}
          </div>
        </div>

        {/* Continuous Surah Audio Player Element */}
        <audio 
          ref={audioRef} 
          src={getSurahAudioUrl(selectedSurah.number)}
          preload="none"
          onEnded={() => setIsPlayingSurah(false)}
          onPause={() => setIsPlayingSurah(false)}
          onPlay={() => {
            setIsPlayingSurah(true);
            setIsAudioLoading(false);
            setPlayingAyahId(null);
            ayahAudioRef.current?.pause();
          }}
          onCanPlay={() => setIsAudioLoading(false)}
          onWaiting={() => setIsAudioLoading(true)}
          className="hidden"
        />

        {/* Ayah Audio Player Element */}
        <audio
          ref={ayahAudioRef}
          src={playingAyahId ? getAyahAudioUrl(playingAyahId) : undefined}
          preload="none"
          onEnded={() => {
            if (!selectedSurah) return;
            const currentIndex = selectedSurah.ayahs.findIndex(a => a.number === playingAyahId);
            if (currentIndex >= 0 && currentIndex < selectedSurah.ayahs.length - 1) {
              setPlayingAyahId(selectedSurah.ayahs[currentIndex + 1].number);
            } else {
              setPlayingAyahId(null);
            }
          }}
          onCanPlay={(e) => e.currentTarget.play()}
          className="hidden"
        />
        
        {/* Floating Mini Player for when users scroll down */}
        {isPlayingSurah && (
          <div className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm bg-slate-900 text-emerald-50 rounded-full p-3 px-6 shadow-2xl flex items-center justify-between z-50 border border-slate-700 animate-in slide-in-from-bottom-5">
            <div className="flex items-center gap-4">
              <button 
                onClick={togglePlaySurah} 
                className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center hover:bg-red-400 transition-colors shadow-lg shadow-red-500/20 text-emerald-50"
              >
                <Pause className="w-5 h-5 fill-current" />
              </button>
            </div>
            
            <div className="flex flex-col text-sm font-bold text-slate-300">
              <span>{selectedSurah.name}</span>
              <span className="text-xs text-slate-500 font-normal">{selectedReciter.name.replace(/\s*\(.*?\)\s*/g, '')}</span>
            </div>

            <Music className="w-5 h-5 text-emerald-400 animate-pulse" />
          </div>
        )}

        {/* Tafseer Modal */}
        {tafseerModalOpen && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
            <div className="bg-slate-900 dark:bg-slate-900 w-full max-w-lg rounded-3xl shadow-xl overflow-hidden border border-slate-800 dark:border-slate-800 animate-in zoom-in-95">
              <div className="p-4 border-b border-slate-800 dark:border-slate-800 flex items-center justify-between bg-emerald-950/50/50 dark:bg-emerald-900/20">
                <h3 className="font-bold text-gray-100 dark:text-gray-100 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-800/50 flex items-center justify-center text-emerald-700 dark:text-emerald-300 font-bold">
                    {tafseerAyahInfo?.numberInSurah}
                  </div>
                  التفسير الميسر
                </h3>
                <button
                  onClick={() => setTafseerModalOpen(false)}
                  className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-slate-800 text-gray-500 dark:text-gray-400 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 max-h-[60vh] overflow-y-auto w-full text-right" style={{ direction: 'rtl' }}>
                {tafseerLoading ? (
                  <div className="flex flex-col items-center justify-center py-10 gap-3 text-emerald-600">
                    <Loader2 className="w-8 h-8 animate-spin" />
                    <span className="font-bold font-cairo">جاري جلب التفسير...</span>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <p className="text-xl md:text-2xl font-amiri text-emerald-200 dark:text-emerald-300 leading-loose border-b border-slate-800 dark:border-slate-800 pb-4">
                      {tafseerAyahInfo?.text}
                    </p>
                    <p className="text-lg leading-relaxed text-gray-300 dark:text-gray-300 font-cairo">
                      {tafseerText}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

      </div>
    );
  }

  return (
    <div className="w-full max-w-5xl mx-auto pb-24">
      <div className="w-full h-48 md:h-64 rounded-3xl overflow-hidden relative mb-8 shadow-sm group">
        <img src="https://images.unsplash.com/photo-1603504344070-7608ad1ca233?q=80&w=1200&auto=format&fit=crop" alt="Quran" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-emerald-900/40 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 via-transparent to-transparent"></div>
        <div className="absolute top-0 right-0 p-8 text-emerald-50 w-full h-full flex flex-col justify-end text-right">
          <h2 className="text-3xl md:text-4xl font-bold font-amiri mb-2">كتاب الله</h2>
          <p className="text-emerald-100 text-lg font-cairo">نور يضيء دروب الحياة</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-100 dark:text-gray-100 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600" />
            المصحف الشريف
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">سور القرآن الكريم كاملة</p>
        </div>
        
        <div className="relative w-full md:w-72">
          <input 
            type="text" 
            placeholder="ابحث عن سورة..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-800 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all placeholder-gray-400"
          />
          <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 text-emerald-600">
          <Loader2 className="w-10 h-10 animate-spin mb-4" />
          <p className="text-lg">جاري تحميل السور...</p>
        </div>
      ) : error ? (
        <div className="flex flex-col items-center justify-center py-20 text-red-500">
          <p className="text-lg font-medium">{error}</p>
        </div>
      ) : surahLoading ? (
        <div className="flex flex-col items-center justify-center py-20 text-emerald-600">
          <Loader2 className="w-10 h-10 animate-spin mb-4" />
          <p className="text-lg">جاري تحميل الآيات...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredSurahs.map((surah) => (
            <button
              key={surah.number}
              onClick={() => loadSurah(surah.number)}
              className="bg-slate-900 dark:bg-slate-900 p-5 rounded-xl border border-slate-800 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-emerald-200 hover:-translate-y-1 transition-all group text-right flex items-center justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-lg bg-emerald-950/50 flex items-center justify-center text-emerald-700 font-bold group-hover:bg-emerald-600 group-hover:text-emerald-50 transition-colors">
                    {surah.number}
                  </div>
                  <h3 className="font-amiri text-xl font-bold text-gray-200 dark:text-gray-200">{surah.name}</h3>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mr-13">آياتها {surah.numberOfAyahs}</p>
              </div>
            </button>
          ))}
          {filteredSurahs.length === 0 && (
            <div className="col-span-full py-12 text-center text-gray-500 dark:text-gray-400">
              لا توجد نتائج تطابق بحثك
            </div>
          )}
        </div>
      )}
    </div>
  );
}
