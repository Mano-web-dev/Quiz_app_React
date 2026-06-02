import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col gap-5 text-center bg-gray-800 rounded-2xl p-10 border border-gray-700 shadow-2xl overflow-hidden z-20 relative max-w-2xl mx-auto mt-20 text-white">
      <div className="absolute -top-24 -left-24 w-48 h-48 bg-blue-500/10 blur-3xl rounded-full"></div>
      <i className="fa-solid fa-brain text-6xl text-blue-500 mb-6 block text-center"></i>
      <h1 className="text-4xl font-bold mb-4 bg-linear-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">Ultimate Quiz</h1>
      <p className="text-gray-400 mb-8">Test your knowledge across multiple domains</p>
      <button 
        onClick={() => navigate('/category')}
        className="px-12 py-4 bg-blue-600 hover:bg-blue-700 rounded-2xl font-bold text-lg shadow-xl shadow-blue-900/30 transition-all active:scale-95"
      >
        Get Started
      </button>
      <div className="flex gap-4">
        <button className="flex-1 py-3 bg-gray-700 hover:bg-gray-600 rounded-xl font-bold transition-all text-sm" onClick={() => navigate('/addQ')} >
          <i className="fa-solid fa-plus mr-1"></i> Add Question
        </button>
        <button className="flex-1 py-3 bg-gray-700 hover:bg-gray-600 rounded-xl font-bold transition-all text-sm" onClick={() => navigate('/manageQ')} >
          <i className="fa-solid fa-list-check mr-1"></i> Manage
        </button>
      </div>
    </div>
  );
};

export default HomePage;
