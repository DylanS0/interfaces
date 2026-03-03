import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Banner } from './components/Banner';
import { ProductCarousel } from './components/ProductCarousel';
import { Footer } from './components/Footer';

const MOCK_DATA = [
  { id: 1, name: "Air Max Retro", price: 120, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=400" },
  { id: 2, name: "Desert Runner", price: 95, img: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=400" },
  { id: 3, name: "Neo Carbon", price: 150, img: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&q=80&w=400" },
];

export default function App() {
  const [theme, setTheme] = useState('light');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState([]);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    document.documentElement.className = theme;
  }, [theme]);

  const addToCart = (product) => {
    setCart([...cart, product]);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 4000);
  };

  const undoLastAction = () => {
    setCart(cart.slice(0, -1));
    setShowToast(false);
  };

  const filtered = MOCK_DATA.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="min-h-screen">
      <Header theme={theme} setTheme={setTheme} cartCount={cart.length} onSearch={setSearch} onCheckout={() => alert('Yendo al pago...')} />
      <Banner onCTA={() => document.getElementById('catalog').scrollIntoView()} />
      <div id="catalog">
        <ProductCarousel products={filtered} onAdd={addToCart} searchQuery={search} clearSearch={() => setSearch('')} />
      </div>
      <Footer />

      {/* Toast con Regla 6 (Deshacer) */}
      {showToast && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-secondary text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-6 animate-slide-up">
          <span className="font-bold italic">¡Añadido al carrito!</span>
          <button onClick={undoLastAction} className="bg-white text-secondary px-3 py-1 rounded-lg text-xs font-black uppercase">Deshacer</button>
        </div>
      )}
    </div>
  );
}