import { AlertCircle } from 'lucide-react';

export const ProductCard = ({ product, onAdd }) => (
  <div className="snap-center shrink-0 w-72 rounded-3xl overflow-hidden shadow-xl border border-secondary/10 bg-card transition-all hover:-translate-y-2">
    <div className="h-60 overflow-hidden">
      <img src={product.img} alt={product.name} className="w-full h-full object-cover" />
    </div>
    <div className="p-5">
      <h3 className="font-bold text-xl mb-1">{product.name}</h3>
      <div className="flex justify-between items-center mt-4">
        <span className="font-black text-2xl text-secondary">${product.price}</span>
        <button 
          onClick={() => onAdd(product)}
          className="bg-primary text-white px-5 py-2 rounded-xl font-bold hover:opacity-90 active:scale-95 transition-all">
          Añadir
        </button>
      </div>
    </div>
  </div>
);

export const ProductCarousel = ({ products, onAdd, searchQuery, clearSearch }) => {
  if (products.length === 0) return (
    <div className="py-20 text-center flex flex-col items-center">
      <AlertCircle size={60} className="text-primary mb-4 animate-pulse" />
      <h2 className="text-2xl font-bold">¡Ups! No encontramos "{searchQuery}"</h2>
      <button onClick={clearSearch} className="mt-4 text-secondary underline font-bold">Ver todos los productos</button>
    </div>
  );

  return (
    <section className="max-w-7xl mx-auto py-16 px-6">
      <h2 className="text-3xl font-black mb-10 uppercase tracking-widest text-center">Tendencias 🔥</h2>
      <div className="flex gap-8 overflow-x-auto pb-10 snap-x hide-scrollbar">
        {products.map(p => <ProductCard key={p.id} product={p} onAdd={onAdd} />)}
      </div>
    </section>
  );
};