import React, { useState } from 'react';

const products = [
  {
    id: 1,
    name: "Minimalist Matte Black Skin",
    description: "Double Sided Card Skin",
    price: 99,
    imageUrl: "https://i.pinimg.com/736x/9f/0f/f7/9f0ff7e521f6f3aed115548755506e20.jpg",
    inStock: true,
  },
  {
    id: 2,
    name: "Gurren Lagann Custom Skin",
    description: "Double Sided Card Skin",
    price: 99,
    imageUrl: "https://via.placeholder.com/400x250/ff4500/ffffff?text=Anime+Custom",
    inStock: true,
  },
  {
    id: 3,
    name: "Hollow Knight Void Skin",
    description: "Double Sided Card Skin",
    price: 99,
    imageUrl: "https://via.placeholder.com/400x250/2d3436/ffffff?text=Hollow+Knight",
    inStock: true,
  },
  {
    id: 4,
    name: "Hades Inferno Skin",
    description: "Double Sided Card Skin",
    price: 99,
    imageUrl: "https://via.placeholder.com/400x250/d63031/ffffff?text=Hades",
    inStock: true,
  },
  {
    id: 5,
    name: "Dead Cells Run Skin",
    description: "Double Sided Card Skin",
    price: 99,
    imageUrl: "https://via.placeholder.com/400x250/6c5ce7/ffffff?text=Dead+Cells",
    inStock: true,
  },
  {
    id: 6,
    name: "Transparent Frosted Skin",
    description: "Single Sided Card Skin",
    price: 79,
    imageUrl: "https://via.placeholder.com/400x250/e2e8f0/111111?text=Frosted+Clear",
    inStock: false,
  }
];

export default function App() {
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = () => {
    setCartCount(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      
      {/* Announcement Bar */}
      <div className="w-full bg-black text-white text-xs font-bold tracking-widest uppercase py-2 flex justify-center overflow-hidden">
        <p className="animate-pulse">
          BUY 2 GET 1 FREE • FREE DELIVERY ON ORDERS OVER ₹490
        </p>
      </div>

      {/* Header / Navbar */}
      <header className="w-full border-b border-gray-100 py-4 px-6 flex justify-between items-center sticky top-0 bg-white z-50">
        <div className="flex space-x-6 text-sm font-medium">
          <a href="#" className="hover:text-gray-500 hidden md:block">Home</a>
          <a href="#" className="hover:text-gray-500 hidden md:block">Catalog</a>
        </div>
        
        <h1 className="text-2xl font-extrabold tracking-tighter uppercase">
          Holdsters
        </h1>
        
        <div className="flex space-x-6 text-sm font-medium items-center">
          <a href="#" className="hover:text-gray-500 hidden md:block">Log in</a>
          <button className="flex items-center space-x-1 hover:text-gray-500">
            <span>Cart</span>
            {cartCount > 0 && (
              <span className="bg-black text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Hero / Brand Messaging */}
      <section className="py-12 px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-2">
          Drip your card.
        </h2>
        <p className="text-gray-500 font-medium tracking-wide text-sm md:text-base">
          Ultra thin • Easy Apply • Premium Finish
        </p>
      </section>

      {/* Product Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">
          {products.map((product) => (
            <div key={product.id} className="group flex flex-col group">
              <div className="relative w-full aspect-[1.58/1] bg-gray-100 rounded-lg overflow-hidden mb-4 border border-gray-200 shadow-sm transition-transform duration-300 group-hover:scale-[1.02]">
                <img 
                  src={product.imageUrl} 
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {!product.inStock && (
                  <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
                    <span className="bg-white text-black px-3 py-1 text-xs font-bold uppercase tracking-wider shadow-sm">
                      Sold Out
                    </span>
                  </div>
                )}
              </div>

              <div className="text-center flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-tight mb-1">
                    {product.name}
                  </h3>
                  <p className="text-xs text-gray-500 mb-2">
                    {product.description}
                  </p>
                  <p className="text-sm font-medium mb-4">
                    Rs. {product.price}
                  </p>
                </div>
                
                <button 
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className={`w-full py-3 text-xs font-bold uppercase tracking-widest transition-colors ${
                    product.inStock 
                      ? 'bg-black text-white hover:bg-gray-800' 
                      : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {product.inStock ? 'Add to Bag' : 'Out of Stock'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-gray-100 py-8 px-6 text-center text-xs text-gray-500">
        <div className="mb-4 space-x-4 font-medium uppercase tracking-wider">
          <a href="#" className="hover:text-black">Store Policy</a>
          <span>•</span>
          <a href="#" className="hover:text-black">Terms of Service</a>
          <span>•</span>
          <a href="#" className="hover:text-black">Shipping</a>
        </div>
        <p>HOLDSTERS © 2026</p>
      </footer>

    </div>
  );
}
