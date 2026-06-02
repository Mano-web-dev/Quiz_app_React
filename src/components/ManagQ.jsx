import { useNavigate } from "react-router-dom";

export default function ManagQ({ questions, onDelete }) {
  const navigate = useNavigate();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-md">
      <div className="bg-gray-800 border border-gray-700 rounded-3xl p-8 max-w-2xl w-full max-h-[85vh] shadow-2xl relative animate-in fade-in zoom-in duration-300 flex flex-col text-white">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Manage Custom Questions
          </h2>
          <button
            onClick={() => navigate("/")}
            className="text-gray-500 hover:text-white transition-colors"
          >
            <i className="fa-solid fa-xmark text-xl"></i>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto space-y-3 mb-8 pr-2 custom-scrollbar">
          {questions.length === 0 ? (
            <div className="text-center py-16">
              <i className="fa-solid fa-folder-open text-4xl text-gray-600 mb-4 block"></i>
              <p className="text-gray-500">No custom questions found.</p>
            </div>
          ) : (
            questions.map((q) => (
              <div
                key={q.id}
                className="group flex items-center justify-between p-4 bg-gray-900/50 rounded-2xl border border-gray-700 hover:border-blue-500/50 transition-all hover:bg-gray-700/30"
              >
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate text-gray-200">
                    {q.question_en}
                  </p>
                  <p className="text-xs text-gray-500 truncate mt-1">
                    {q.options_en.join(" • ")}
                  </p>
                </div>
                <button
                  onClick={() => {
                    if (confirm("Delete this question?")) onDelete(q.id);
                  }}
                  className="p-2 text-gray-500 hover:text-red-400 transition-all opacity-0 group-hover:opacity-100"
                >
                  <i className="fa-solid fa-trash-can"></i>
                </button>
              </div>
            ))
          )}
        </div>

        <button
          onClick={() => navigate("/")}
          className="w-full py-4 bg-gray-700 hover:bg-gray-600 rounded-2xl font-bold transition-all active:scale-95"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}
