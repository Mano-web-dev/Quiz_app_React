const QuizLang = ({ currentLang, setLang }) => {
  return (
    <div className="fixed top-5 right-5 z-50 flex gap-2 bg-slate-800 p-2 rounded-full shadow-md border border-cyan-500">
      <button 
        onClick={() => setLang('ar')}
        className={`px-4 py-1 rounded-full text-sm font-medium transition-all ${currentLang === 'ar' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}`}
      >
        العربية
      </button>
      <button 
        onClick={() => setLang('en')}
        className={`px-4 py-1 rounded-full text-sm font-medium transition-all ${currentLang === 'en' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}`}
      >
        English
      </button>
    </div>
  );
};

export default QuizLang;
