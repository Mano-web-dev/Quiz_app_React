import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './components/HomePage';
import QuizLang from './components/QuizLang';
import QuizCategory from './components/QuizCategory';
import QuizCard from './components/QuizCard';
import QuizResult from './components/QuizResult';
import AlertCard from './components/AlertCard';

export default function App() {
  const [language, setLanguage] = useState(localStorage.getItem('lang') || 'en');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [score, setScore] = useState(0);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [questions, setQuestions] = useState([]); 
  const [filteredQuestions, setFilteredQuestions] = useState([]);
  const [alert, setAlert] = useState({ open: false, title: '', message: '' });

  useEffect(() => {
    fetch('/questions.json')
      .then(res => res.json())
      .then(data => setQuestions(data))
      // eslint-disable-next-line no-unused-vars
      .catch(err => setAlert({ open: true, title: 'Error', message: 'Failed to load questions' }));
  }, []);

  const handleCategorySelect = (cat) => {
    setSelectedCategories(prev => {
      if (!prev.includes(cat) && prev.length >= 5) {
        setAlert({ 
          open: true, 
          title: language === 'ar' ? 'تنبيه' : 'Attention', 
          message: language === 'ar' ? 'يمكنك اختيار 5 أقسام كحد أقصى' : 'You can select a maximum of 5 categories' 
        });
        return prev;
      }
      return prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat];
    });
  };

  const prepareQuiz = () => {
    if (selectedCategories.length < 3) {
      setAlert({ 
        open: true, 
        title: language === 'ar' ? 'تنبيه' : 'Attention', 
        message: language === 'ar' ? 'يرجى اختيار 3 أقسام على الأقل' : 'Please select at least 3 categories' 
      });
      return false;
    }
    
    let quizPool = [];
    selectedCategories.forEach(cat => {
      const catQuestions = questions[cat] || [];
      const actualQuestions = catQuestions.filter(q => q.question_en);
      quizPool = [...quizPool, ...actualQuestions];
    });

    setFilteredQuestions(quizPool);
    setScore(0);
    setCurrentQuestionIdx(0);
    return true;
  };

  const handleAnswer = (answer) => {
    const currentQ = filteredQuestions[currentQuestionIdx];
    if (!currentQ) return;
    const correct = currentQ.correct[language];
    
    if (answer === correct) {
      setScore(prev => prev + 1);
    }
    
    setCurrentQuestionIdx(prev => prev + 1);
  };

  const resetQuiz = () => {
    setSelectedCategories([]);
    setScore(0);
    setCurrentQuestionIdx(0);
    setFilteredQuestions([]);
  };

  return (
    <Router>
      <div 
        className={`min-h-screen bg-gray-900 text-white font-sans selection:bg-blue-500/30 overflow-x-hidden ${language === 'ar' ? 'text-right' : 'text-left'}`}
        dir={language === 'ar' ? 'rtl' : 'ltr'}
      >
        <QuizLang currentLang={language} setLang={setLanguage} />
        <AlertCard 
          isOpen={alert.open} 
          title={alert.title} 
          message={alert.message} 
          onClose={() => setAlert({ ...alert, open: false })} 
        />
        
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/category" element={
            <QuizCategory 
              categories={Object.keys(questions)} 
              onSelect={handleCategorySelect} 
              selectedCategories={selectedCategories}
              onConfirm={prepareQuiz} 
              language={language}
            />
          } />
          <Route path="/quiz" element={
            <QuizCard 
              questions={filteredQuestions}
              currentIdx={currentQuestionIdx}
              language={language}
              onAnswer={handleAnswer}
              onQuit={resetQuiz}
            />
          } />
          <Route path="/result" element={
            <QuizResult 
              score={score} 
              total={filteredQuestions.length} 
              onRestart={resetQuiz} 
            />
          } />
        </Routes>
      </div>
    </Router>
  );
}
