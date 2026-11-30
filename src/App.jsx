import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import CategoryFilter from "./components/CategoryFilter";
import ProductList from "./components/ProductList";
import Pagination from "./components/Pagination";
import ProductDetail from "./components/ProductDetail";

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [categories, setCategories] = useState(["Semua"]);
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartCount, setCartCount] = useState(0);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => {
        if (!res.ok) throw new Error("Gagal mengambil data produk dari API");
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });

    fetch("https://fakestoreapi.com/products/categories")
      .then((res) => (res.ok ? res.json() : []))
      .then((apiCategories) => {
        setCategories(["Semua", ...apiCategories]);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory]);

  function handleSelectProduct(product) {
    setSelectedProduct(product);
    setCartCount((prevCount) => prevCount + 1);
  }

  const filteredProducts =
    selectedCategory === "Semua"
      ? products
      : products.filter((item) => item.category === selectedCategory);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentProducts = filteredProducts.slice(
    indexOfFirstItem,
    indexOfLastItem
  );


  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <Navbar cartCount={cartCount} />

      <Routes>
        <Route
          path="/"
          element={
            <main className="max-w-6xl mx-auto px-4 py-8">
              <HeroSection />

              {loading && (
                <p className="py-8 text-center text-gray-600">Memuat produk...</p>
              )}
              {error && (
                <p className="py-8 text-center text-red-600">{error}</p>
              )}

              {!loading && !error && (
                <>
                  <CategoryFilter
                    categories={categories}
                    selectedCategory={selectedCategory}
                    onSelectCategory={setSelectedCategory}
                  />

                  <ProductList
                    product={currentProducts}
                    onSelectProduct={handleSelectProduct}
                  />

                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                  />
                </>
              )}
            </main>
          }
        />

        <Route path="/products/:id" element={<ProductDetail />} />
      </Routes>
    </div>
  );
}