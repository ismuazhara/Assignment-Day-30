import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const LOCAL_WEBP_BY_ID = {
  1: "/images/tas.webp",
  2: "/images/kaosputih.webp",
  3: "/images/jaketcoklat.webp",
  4: "/images/kaosbiru.webp",
  5: "/images/gelangnaga.webp",
  6: "/images/gelang.webp",
};

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Gagal memuat detail produk.");
        return res.json();
      })
      .then((data) => {
        if (ignore) return;
        setProduct(data);
        setError(null);
        setLoading(false);
      })
      .catch((err) => {
        if (ignore) return;
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p className="p-8 text-center text-gray-600">Memuat detail produk...</p>;
  if (error) return <p className="p-8 text-center text-red-600 font-medium">{error}</p>;
  if (!product) return null;

  return (
    <div className="max-w-4xl mx-auto p-6 mt-8 bg-white border border-gray-200 rounded-xl shadow-sm">
      <Link to="/" className="text-sm font-semibold text-amber-800 hover:underline">
        &larr; Kembali ke Katalog
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 items-center">
        <img
          src={product.image}
          alt={product.title}
          fetchPriority="high"
          decoding="async"
          onError={(e) => {
            const fallback = LOCAL_WEBP_BY_ID[product.id];
            if (fallback && e.currentTarget.dataset.fallbackApplied !== "true") {
              e.currentTarget.dataset.fallbackApplied = "true";
              e.currentTarget.src = fallback;
            }
          }}
          className="h-64 w-full object-contain"
        />
        <div>
          <span className="text-xs font-semibold uppercase text-amber-800 bg-amber-100 px-2.5 py-1 rounded-full">
            {product.category}
          </span>
          <h1 className="text-xl font-bold text-gray-900 mt-3">
            {product.title}
          </h1>
          <p className="text-sm text-gray-600 mt-3 leading-relaxed">
            {product.description}
          </p>
          <p className="text-xl font-bold text-emerald-600 mt-4">
            ${product.price}
          </p>
        </div>
      </div>
    </div>
  );
}