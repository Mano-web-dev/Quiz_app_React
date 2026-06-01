const CategoryCard = ({ category, isSelected, onSelect }) => {
  return (
    <button 
      onClick={() => onSelect(category)}
      className={`py-4 px-6 rounded-xl font-bold transition-all border ${
        isSelected 
        ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-900/30' 
        : 'bg-gray-800 border-gray-700 text-gray-400 hover:bg-gray-700'
      }`}
    >
      {category}
    </button>
  );
};

export default CategoryCard;
