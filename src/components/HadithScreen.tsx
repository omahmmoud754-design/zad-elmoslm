import { useState, useEffect, useMemo } from 'react';
import { BookText, Search, Loader2, ArrowRight, ChevronRight, ChevronLeft, Copy } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ApiHadith {
  hadithnumber: number;
  arabicnumber: number;
  text: string;
  reference: {
    book: number;
    hadith: number;
  };
}

type BookType = 'bukhari' | null;

let cachedHadiths: ApiHadith[] = [];

const ITEMS_PER_PAGE = 30;

export default function HadithScreen() {
  const [selectedBook, setSelectedBook] = useState<BookType>(null);
  const [hadiths, setHadiths] = useState<ApiHadith[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    if (!selectedBook) return;

    setLoading(true);
    setSearchQuery('');
    setCurrentPage(1);

    if (cachedHadiths.length > 0) {
      setHadiths(cachedHadiths);
      setLoading(false);
      return;
    }

    const url = 'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/ara-bukhari.min.json';

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
          cachedHadiths = data.hadiths || [];
          setHadiths(cachedHadiths);
          setLoading(false);
          setError(null);
        })
        .catch((err) => {
          console.error(err);
          setLoading(false);
          setError('عذراً، فشل في جلب الأحاديث. يرجى المحاولة لاحقاً.');
        });
    }, [selectedBook]);

  const filteredHadiths = useMemo(() => {
    if (!searchQuery.trim()) return hadiths;
    
    // Normalize function to remove diacritics and normalize letters
    const normalizeArabic = (text: string) => {
      return text
        .replace(/[\u064B-\u065F\u0670]/g, '') // Remove tashkeel and superscript alif
        .replace(/[إأآا]/g, 'ا')              // Normalize Alif
        .replace(/[يى]/g, 'ي')                // Normalize Ya / Alif Maksura
        .replace(/ة/g, 'ه');                  // Normalize Ta Marbuta to Ha
    };

    const normalizedQuery = normalizeArabic(searchQuery);

    return hadiths.filter((h) => {
      const normalizedText = normalizeArabic(h.text);
      return normalizedText.includes(normalizedQuery);
    });
  }, [hadiths, searchQuery]);

  const totalPages = Math.ceil(filteredHadiths.length / ITEMS_PER_PAGE);
  const currentHadiths = filteredHadiths.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (selectedBook) {
    return (
      <div className="w-full max-w-4xl mx-auto pb-24">
        <button 
          onClick={() => setSelectedBook(null)}
          className="mb-6 flex items-center gap-2 text-emerald-700 hover:text-emerald-200 transition-colors bg-emerald-950/50 px-4 py-2 rounded-full font-medium"
        >
          <ArrowRight className="w-5 h-5" />
          العودة للكتب
        </button>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-100 dark:text-gray-100 flex items-center gap-3">
              <BookText className="w-8 h-8 text-emerald-600" />
              صحيح البخاري
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-2">
              {loading ? 'جاري تحميل الأحاديث...' : `إجمالي الأحاديث: ${hadiths.length}`}
            </p>
          </div>
          
          <div className="relative w-full md:w-80">
            <input 
              type="text" 
              placeholder="ابحث في الأحاديث..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-800 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all placeholder-gray-400"
            />
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 text-emerald-600">
            <Loader2 className="w-12 h-12 animate-spin mb-4" />
            <p className="text-lg font-medium">جاري تحميل الموسوعة الحديثية...</p>
            <p className="text-sm text-emerald-500/80 mt-2">قد يستغرق بعض الوقت للإصدارات الكاملة</p>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-32 text-red-500">
            <p className="text-lg font-medium">{error}</p>
          </div>
        ) : (
          <>
            <div className="space-y-6">
              {currentHadiths.map((hadith, index) => (
                <motion.div 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: (index % ITEMS_PER_PAGE) * 0.05 }}
                  key={hadith.hadithnumber} 
                  className="bg-slate-900 dark:bg-slate-900 rounded-2xl p-6 md:p-8 shadow-sm border border-slate-800 dark:border-slate-800 relative overflow-hidden group hover:border-emerald-200 transition-colors"
                >
                  <div className="absolute top-0 right-0 w-2 h-full bg-emerald-500 rounded-r-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm">
                      <span className="bg-emerald-950/50 px-3 py-1 rounded-full">
                        صحيح البخاري
                      </span>
                      <span className="text-gray-400">•</span>
                      <span className="text-gray-300 dark:text-gray-400">حديث رقم {hadith.hadithnumber}</span>
                    </div>
                  </div>
                  
                  <p className="text-xl md:text-3xl font-amiri leading-loose text-gray-200 dark:text-gray-200 text-justify mt-2" dir="rtl">
                    {hadith.text}
                  </p>

                  <div className="mt-6 pt-4 border-t border-gray-50 flex items-center justify-between text-sm text-gray-400 font-mono">
                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText(hadith.text);
                        alert('تم النسخ إلى الحافظة');
                      }}
                      className="p-2 hover:bg-emerald-950/50 rounded-full transition-colors flex items-center justify-center text-gray-400 hover:text-emerald-500"
                      title="نسخ"
                    >
                      <Copy className="w-5 h-5" />
                    </button>
                    <span className="bg-slate-950 dark:bg-slate-800/50 px-2 py-1 rounded">كتاب: {hadith.reference?.book} | باب: {hadith.reference?.hadith}</span>
                  </div>
                </motion.div>
              ))}

              {filteredHadiths.length === 0 && !loading && (
                <div className="py-20 text-center text-gray-500 dark:text-gray-400">
                  لا توجد نتائج تطابق بحثك "{searchQuery}"
                </div>
              )}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between mt-10 bg-slate-900 dark:bg-slate-900 p-4 rounded-2xl shadow-sm border border-slate-800 dark:border-slate-800">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-emerald-700 hover:bg-emerald-950/50 disabled:opacity-50 disabled:hover:bg-transparent transition-colors font-medium"
                >
                  <ChevronRight className="w-5 h-5" />
                  السابق
                </button>
                
                <span className="text-gray-300 dark:text-gray-400 font-medium">
                  {currentPage} من {totalPages}
                </span>

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-emerald-700 hover:bg-emerald-950/50 disabled:opacity-50 disabled:hover:bg-transparent transition-colors font-medium"
                >
                  التالي
                  <ChevronLeft className="w-5 h-5" />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    );
  }

  // Book Selection View
  return (
    <div className="w-full max-w-4xl mx-auto pb-24">
      <div className="w-full h-48 md:h-64 rounded-3xl overflow-hidden relative mb-8 shadow-sm group">
        <img src="https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?q=80&w=1200&auto=format&fit=crop" alt="Islamic Architecture" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-teal-900/40 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-teal-950/80 via-transparent to-transparent"></div>
        <div className="absolute top-0 right-0 p-8 text-emerald-50 w-full h-full flex flex-col justify-end text-right">
          <h2 className="text-3xl md:text-4xl font-bold font-amiri mb-2">السنة النبوية</h2>
          <p className="text-teal-100 text-lg font-cairo">هدى النبي ﷺ وسنته</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-100 dark:text-gray-100 flex items-center gap-3">
            <BookText className="w-8 h-8 text-emerald-600" />
            الأحاديث النبوية
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">اختر الكتاب لتصفح الأحاديث والبحث فيها</p>
        </div>
      </div>

      <div className="grid md:grid-cols-1 gap-6 max-w-xl mx-auto">
        <motion.button 
          whileHover={{ y: -5 }}
          onClick={() => setSelectedBook('bukhari')}
          className="bg-slate-900 dark:bg-slate-900 rounded-3xl p-8 border border-slate-800 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all text-right group flex flex-col items-center justify-center relative overflow-hidden"
        >
          <div className="w-20 h-20 bg-emerald-950/50 text-emerald-600 rounded-full flex items-center justify-center mb-6 group-hover:bg-emerald-600 group-hover:text-emerald-50 transition-colors p-4">
             <BookText className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-amiri font-bold text-gray-200 dark:text-gray-200 mb-3 group-hover:text-emerald-700 transition-colors">صحيح البخاري</h2>
          <p className="text-gray-500 dark:text-gray-400 text-center">أصح الكتب بعد القرآن الكريم، جمعه الإمام أبو عبد الله محمد بن إسماعيل البخاري</p>
          <div className="mt-6 px-4 py-1.5 bg-emerald-950/50 text-emerald-700 rounded-full text-sm font-bold flex items-center gap-2">
            تصفح الأحاديث <ChevronLeft className="w-4 h-4" />
          </div>
        </motion.button>
      </div>
    </div>
  );
}
