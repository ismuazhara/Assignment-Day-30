export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <div className="flex items-center justify-center gap-2 mt-8">
      <button
        type="button"
        disabled={currentPage === 1}
        onClick={() => onPageChange((prev) => prev - 1)}
        className="px-3 py-1.5 rounded-lg border text-sm font-medium disabled:opacity-40 cursor-pointer"
      >
        Prev
      </button>

      {pages.map((page) => (
        <button
          key={page}
          type="button"
          onClick={() => onPageChange(page)}
          className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold cursor-pointer ${
            currentPage === page
              ? "bg-amber-800 text-white"
              : "bg-white border text-gray-700 hover:bg-amber-50"
          }`}
        >
          {page}
        </button>
      ))}

      <button
        type="button"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange((prev) => prev + 1)}
        className="px-3 py-1.5 rounded-lg border text-sm font-medium disabled:opacity-40 cursor-pointer"
      >
        Next
      </button>
    </div>
  );
}