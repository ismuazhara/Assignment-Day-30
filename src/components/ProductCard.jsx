import { Link } from "react-router-dom";

export default function ProductCard({ product, onSelectProduct }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between text-left">
      <div>
        {/* Gambar Produk dari API */}
        <img
          src={product.image}
          alt={product.title}
          className="h-44 w-full object-contain mb-4"
        />

        {/* Badge Kategori */}
        <span className="inline-block text-xs font-semibold uppercase tracking-wider text-amber-800 bg-amber-100 px-2.5 py-1 rounded-full mb-3">
          {product.category}
        </span>

        {/* Nama/Judul Produk */}
        <h3 className="text-base font-bold text-gray-900 mb-1 line-clamp-2">
          {product.title}
        </h3>

        {/* Deskripsi Produk */}
        <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
          {product.description}
        </p>
      </div>

      {/* Harga, Tombol Detail, dan Tombol Pesan */}
      <div className="mt-5 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
        <span className="text-base font-bold text-emerald-600">
          ${product.price}
        </span>
        
        <div className="flex items-center gap-2">
          <Link
            to={`/products/${product.id}`}
            className="bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-semibold px-3 py-2 rounded-lg transition"
          >
            Detail
          </Link>
          <button
            type="button"
            onClick={() => onSelectProduct(product)}
            className="bg-amber-700 hover:bg-amber-800 text-white text-xs font-semibold px-3 py-2 rounded-lg transition shadow-sm cursor-pointer"
          >
            Pesan
          </button>
        </div>
      </div>
    </div>
  );
}