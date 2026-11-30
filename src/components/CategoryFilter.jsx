export default function CategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 mb-6">
      {categories.map((category) => {
        const isActive = selectedCategory === category;

        return (
          <button
            key={category}
            type="button"
            onClick={() => onSelectCategory(category)}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold capitalize transition cursor-pointer ${
              isActive
                ? "bg-amber-800 text-white shadow-sm"
                : "bg-white text-gray-700 border border-gray-200 hover:bg-amber-50 hover:text-amber-900"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}