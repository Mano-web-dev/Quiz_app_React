import { useNavigate } from 'react-router-dom';

const QuizResult = () => {
  const navigate = useNavigate();
  
  // Read result from localStorage saved by QuizCard
  const resultData = JSON.parse(localStorage.getItem('finalScore') || '{"score": 0, "total": 0}');
  const { score, total } = resultData;
  
  const accuracy = total > 0 ? Math.round((score / total) * 100) : 0;

  const handleRestart = () => {
    localStorage.removeItem('finalScore');
    navigate('/');
  };

  return (
    <div className="bg-gray-800 rounded-2xl shadow-2xl p-10 border border-gray-700 text-center animate-scale-up max-w-xl mx-auto mt-20 text-white">
      <div className="w-20 h-20 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
        <i className="fa-solid fa-trophy text-4xl text-yellow-500"></i>
      </div>
      <h2 className="text-3xl font-bold mb-2">Well Done!</h2>
      <div className="grid grid-cols-2 gap-4 my-8">
        <div className="bg-gray-700/50 p-4 rounded-xl border border-gray-600">
          <p className="text-gray-400 text-xs uppercase mb-1">Score</p>
          <p className="text-3xl font-bold text-green-400">{score}/{total}</p>
        </div>
        <div className="bg-gray-700/50 p-4 rounded-xl border border-gray-600">
          <p className="text-gray-400 text-xs uppercase mb-1">Accuracy</p>
          <p className="text-3xl font-bold text-blue-400">{accuracy}%</p>
        </div>
      </div>
      <button 
        onClick={handleRestart}
        className="w-full py-4 bg-blue-600 hover:bg-blue-700 rounded-xl font-bold transition-all shadow-xl shadow-blue-900/40"
      >
        Play Again
      </button>
    </div>
  );
};

export default QuizResult;
