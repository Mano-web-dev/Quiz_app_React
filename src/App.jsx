import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './components/HomePage';
import AddQ from './components/AddQ';
import ManagQ from './components/ManagQ';
import QuizCard from './components/QuizCard';
import QuizResult from './components/QuizResult';
import QuizCategory from './components/QuizCategory';
import QuizLang from './components/QuizLang';

const App = () => {
  const [language, setLanguage] = useState(localStorage.getItem('lang') || 'en');
  const [allQuestions, setAllQuestions] = useState({}); // Store full JSON here
  const [customQuestions, setCustomQuestions] = useState(() => {
    const saved = localStorage.getItem('customQuestions');
    return saved ? JSON.parse(saved) : [];
  });
  const [allCategories, setAllCategories] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);

  useEffect(() => {
    localStorage.setItem('customQuestions', JSON.stringify(customQuestions));
    localStorage.setItem('lang', language);
  }, [customQuestions, language]);

  // Eager Load: Load everything immediately on app start
  useEffect(() => {
    fetch('/questions.json')
      .then(res => res.json())
      .then(data => {
        setAllQuestions(data);
        const cats = Object.keys(data);
        if (customQuestions.length > 0 && !cats.includes('Custom')) {
          cats.push('Custom');
        }
        setAllCategories(cats);
      })
      .catch(err => console.error("Failed to load questions:", err));
  }, [customQuestions]);

  const addCustomQuestion = (newQ) => {
    setCustomQuestions(prev => [...prev, newQ]);
  };

  const removeCustomQuestion = (id) => {
    setCustomQuestions(prev => prev.filter(q => q.id !== id));
  };

  const toggleCategory = (cat) => {
    setSelectedCategories(prev => 
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat].slice(0, 5)
    );
  };

  const handleConfirmSelection = () => {
    return selectedCategories.length >= 3;
  };

  // Prepare the filtered questions array based on current selection
  const getQuizQuestions = () => {
    let combined = [];
    selectedCategories.forEach(cat => {
      if (cat === 'Custom') {
        combined.push(...customQuestions);
      } else if (allQuestions[cat]) {
        combined.push(...allQuestions[cat].slice(1));
      }
    });
    return combined;
  };

  return (
    <Router>
      <div className={`min-h-screen bg-gray-900 text-white font-sans ${language === 'ar' ? 'rtl' : 'ltr'}`} dir={language === 'ar' ? 'rtl' : 'ltr'}>
        <QuizLang currentLang={language} setLang={setLanguage} />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route 
            path="/category" 
            element={
              <QuizCategory 
                categories={allCategories} 
                onSelect={toggleCategory} 
                selectedCategories={selectedCategories} 
                onConfirm={handleConfirmSelection} 
                language={language} 
              />
            } 
          />
          <Route path="/quiz" element={<QuizCard questions={getQuizQuestions()} language={language} />} /> 
          <Route path="/result" element={<QuizResult />} />
          <Route path="/addQ" element={<AddQ onSave={addCustomQuestion} />} />
          <Route path="/manageQ" element={<ManagQ questions={customQuestions} onDelete={removeCustomQuestion} />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
