export default function Navbar({cartCount = 0}){
    return (
    <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <span className="text-xl font-bold text-amber-800">
                ToLine (Toserba - Online)
            </span>
            
            {/*Indikator Keranjang Pesanan  */}
            <div className="flex items-center gap-2 bg-amber-50 text-amber-900 border border-amber-200 px-3 py-1.5 rounded-full text-sm font-semibold">
                <span> 🛒 </span>
                <span className="bg-amber-700 text-white text-sm px-2 py-0.5 rounded-full">
                    {cartCount}
                </span>
            </div>
        </div>
    </header>
    )
} 