import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const QuizCard = ({ questions, language }) => {
  const navigate = useNavigate();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showSResult, setShowSResult] = useState(false);

  const total = questions ? questions.length : 0;

  useEffect(() => {
    if (total === 0) return;
    if (currentIdx >= total) {
      // We need to pass the score to Result. 
      // Since we don't have a global state like Redux, we'll use localStorage for the final score.
      localStorage.setItem('finalScore', JSON.stringify({ score, total }));
      navigate('/result');
      return;
    }
  }, [currentIdx, total, navigate, score]);

  const handleSelect = (option) => {
    setSelectedOption(option);
    setShowSResult(true);
    
    const qData = (questions && questions[currentIdx]) ? questions[currentIdx] : null;
    const correctOption = (qData && qData.correct) ? qData.correct[language] : null;
    
    if (option === correctOption) {
      setScore(prev => prev + 1);
    }

    setTimeout(() => {
      setCurrentIdx(prev => prev + 1);
      setSelectedOption(null);
      setShowSResult(false);
      setTimeLeft(15);
    }, 1500);
  };
  useEffect(() => {
    if (total === 0) return;
    if (timeLeft === 0 && !showSResult) {
      setTimeout(() => {
        handleSelect(null);
      }, 0);
      return;
    }
    if (showSResult) return;
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, showSResult, total]);


  if (!questions || total === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-center p-4">
        <i className="fa-solid fa-circle-exclamation text-6xl text-yellow-500 mb-4"></i>
        <h2 className="text-2xl font-bold mb-2">No Questions Found</h2>
        <p className="text-gray-400 mb-6">Please add some questions or select categories first.</p>
        <button onClick={() => navigate('/')} className="px-6 py-2 bg-blue-600 rounded-xl font-bold">Back to Home</button>
      </div>
    );
  }

  const qData = (questions && questions[currentIdx]) ? questions[currentIdx] : null;
  const questionText = qData ? (language === 'ar' ? qData.question_ar : qData.question_en) : 'Loading question...';
  const options = qData ? (language === 'ar' ? qData.options_ar : qData.options_en) : [];
  const correctOption = (qData && qData.correct) ? qData.correct[language] : null;

  return (
    <div className="flex flex-col bg-gray-800 rounded-2xl shadow-2xl p-8 border border-gray-700 relative overflow-hidden animate-fade-in max-w-2xl mx-auto mt-10 text-white">
      <div className="absolute top-0 left-0 w-full h-2 bg-gray-700 z-0">
        <div 
          className="h-full bg-blue-500 shadow-[0_0_15px_#3b82f6] transition-all duration-300" 
          style={{ width: `${(currentIdx / total) * 100}%` }}
        ></div>
      </div>

      <div className="flex justify-between items-center mb-6 mt-2">
        <span className="bg-gray-700 px-3 py-1 rounded-lg text-blue-400 font-mono text-sm font-bold">
          {currentIdx + 1}/{total}
        </span>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-gray-400 font-mono">
            <i className="fa-solid fa-clock-rotate-left"></i>
            <span className={timeLeft < 5 ? 'text-red-500 animate-pulse' : ''}>{timeLeft}s</span>
          </div>
          <button onClick={() => navigate('/')} className="text-gray-500 hover:text-red-400 transition-colors text-xl">
            <i className="fa-solid fa-arrow-right-from-bracket"></i>
          </button>
        </div>
      </div>
      
      <h2 className="text-2xl font-semibold mb-8 leading-tight min-h-16 text-center">{questionText}</h2>
      
      <div className="grid grid-cols-1 gap-4 mb-6">
        {options && options.map((opt, idx) => {
          let btnClass = "option-btn w-full py-4 px-6 bg-gray-700 hover:bg-gray-600 rounded-xl font-medium transition-all border border-gray-600";
          
          if (showSResult) {
            if (opt === correctOption) {
              btnClass = "w-full py-4 px-6 bg-green-600 border-green-400 text-white rounded-xl font-bold transition-all border-2 shadow-lg shadow-green-900/30";
            } else if (opt === selectedOption && opt !== correctOption) {
              btnClass = "w-full py-4 px-6 bg-red-600 border-red-400 text-white rounded-xl font-bold transition-all border-2 shadow-lg shadow-red-900/30";
            } else {
              btnClass = "w-full py-4 px-6 bg-gray-700 border-gray-700 text-gray-500 rounded-xl font-medium transition-all border opacity-50";
            }
          } else {
            btnClass += " hover:border-blue-500";
          }

          return (
            <button 
              key={idx}
              disabled={showSResult}
              onClick={() => handleSelect(opt)}
              className={btnClass}
              style={{ textAlign: language === 'ar' ? 'right' : 'left' }}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuizCard;
