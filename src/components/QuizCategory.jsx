import { useNavigate } from 'react-router-dom';

const QuizCategory = ({ categories, onSelect, selectedCategories, onConfirm, language }) => {
  const navigate = useNavigate();

  const handleConfirm = () => {
    if (onConfirm()) {
      navigate('/quiz');
    }
  };

  const counterText = language === 'ar' 
    ? `مختار: ${selectedCategories.length} / 5` 
    : `Selected: ${selectedCategories.length} / 5`;

  return (
    <div className="relative animate-fade-in w-full max-w-2xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6 px-2">
        <h2 className="text-xl font-bold">
          {language === 'ar' ? 'اختر الأقسام' : 'Select Categories'}
        </h2>
        <span className="bg-blue-600/20 text-blue-400 px-4 py-1 rounded-full text-sm font-mono border border-blue-500/30">
          {counterText}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {categories.map((cat) => (
          <button 
            key={cat}
            onClick={() => onSelect(cat)}
            className={`py-4 px-6 rounded-xl font-bold transition-all border ${
              selectedCategories.includes(cat) 
              ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-900/30' 
              : 'bg-gray-800 border-gray-700 text-gray-400 hover:bg-gray-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="mt-10 flex justify-center">
        <button 
          onClick={handleConfirm}
          className="px-12 py-4 bg-blue-600 hover:bg-blue-700 rounded-2xl font-bold text-lg shadow-xl transition-all active:scale-95"
        >
          {language === 'ar' ? 'تأكيد الاختيار' : 'Confirm Selection'}
        </button>
      </div>
    </div>
  );
};

export default QuizCategory;
