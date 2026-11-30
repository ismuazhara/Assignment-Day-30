

import ProductCard from "./ProductCard";

export default function ProductList ({product, onSelectProduct}){
    return(
        <section className="py-8">
            {/* Judul Katalog dan Sub Judul */}
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                    Daftar Menu Pilihan
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                    Temukan Kopi dan Matcha Favoritmu di sini.
                </p>
            </div>
            {/* Grid Responsif untuk menampilkan kartu product */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {(product || []).map((item)=>(
                    <ProductCard 
                    key={item.id} 
                    product={item}
                    onSelectProduct={onSelectProduct} 
                    />
                ))}
            </div>
        </section>
    );
}