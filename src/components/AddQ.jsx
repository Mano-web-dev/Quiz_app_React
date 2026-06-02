import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AddQ({ onSave }) {
  const navigate = useNavigate();
  const [qText, setQText] = useState('');
  const [optionsText, setOptionsText] = useState('');
  const [correctText, setCorrectText] = useState('');
  const [error, setError] = useState('');

  const handleSave = () => {
    setError('');
    if (!qText || !optionsText || !correctText) {
      setError('Please fill all fields!');
      return;
    }
    
    const optionsArray = optionsText.split('-').map(opt => opt.trim()).filter(s => s !== '');
    
    if (optionsArray.length < 2) {
      setError('Please add at least 2 options!');
      return;
    }
    
    if (!optionsArray.includes(correctText.trim())) {
      setError('Correct answer must match one of the options!');
      return;
    }
    
    const newQuestion = {
      id: Date.now(),
      question_en: qText,
      question_ar: qText, // Defaulting to same as EN as per vanilla logic
      options_en: optionsArray,
      options_ar: optionsArray,
      correct: { en: correctText.trim(), ar: correctText.trim() }
    };

    onSave(newQuestion);
    navigate('/');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-md">
      <div className="bg-gray-800 border border-gray-700 rounded-3xl p-8 max-w-lg w-full shadow-2xl relative animate-in fade-in zoom-in duration-300 text-white">
        <div className="absolute -top-12 -left-12 w-32 h-32 bg-blue-500/20 blur-3xl rounded-full"></div>
        
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600/20 rounded-2xl mb-4 text-blue-500">
            <i className="fa-solid fa-plus text-2xl"></i>
          </div>
          <h2 className="text-3xl font-bold bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Create Question
          </h2>
          <p className="text-gray-400 text-sm mt-2">Build your custom challenge</p>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-500/10 border border-red-500/50 text-red-400 text-sm rounded-xl text-center animate-shake">
            {error}
          </div>
        )}

        <div className="space-y-5 mb-8 text-left">
          <div className="group">
            <label className="block mb-2 text-xs font-semibold text-gray-500 uppercase tracking-wider group-focus-within:text-blue-400 transition-colors">Question Text</label>
            <input
              type="text"
              className="w-full bg-gray-900/50 border border-gray-700 rounded-xl py-3 px-4 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-white placeholder-gray-600"
              placeholder="e.g. What is the capital of France?"
              value={qText}
              onChange={(e) => setQText(e.target.value)}
            />
          </div>

          <div className="group">
            <label className="block mb-2 text-xs font-semibold text-gray-500 uppercase tracking-wider group-focus-within:text-blue-400 transition-colors">Options (Separate with -)</label>
            <input
              type="text"
              className="w-full bg-gray-900/50 border border-gray-700 rounded-xl py-3 px-4 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-white placeholder-gray-600"
              placeholder="Paris - London - Berlin - Madrid"
              value={optionsText}
              onChange={(e) => setOptionsText(e.target.value)}
            />
          </div>

          <div className="group">
            <label className="block mb-2 text-xs font-semibold text-gray-500 uppercase tracking-wider group-focus-within:text-blue-400 transition-colors">Correct Answer</label>
            <input
              type="text"
              className="w-full bg-gray-900/50 border border-gray-700 rounded-xl py-3 px-4 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-white placeholder-gray-600"
              placeholder="Must be exactly as written in options"
              value={correctText}
              onChange={(e) => setCorrectText(e.target.value)}
            />
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => navigate('/')}
            className="flex-1 py-3 bg-gray-700 hover:bg-gray-600 rounded-xl font-bold transition-all active:scale-95"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-bold transition-all shadow-lg shadow-blue-900/40 active:scale-95"
          >
            Save Question
          </button>
        </div>
      </div>
    </div>
  );
}
