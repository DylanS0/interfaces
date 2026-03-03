export const Banner = ({ onCTA }) => (
  <section className="relative w-full h-[45vh] flex items-center justify-center overflow-hidden bg-primary text-white">
    <div className="absolute inset-0 opacity-25 bg-[url('https://images.unsplash.com/photo-1556906781-9a412961c28c?q=80&w=2000')] bg-cover bg-center"></div>
    <div className="relative z-10 text-center px-6">
      <h1 className="text-5xl font-black mb-4 tracking-tighter uppercase italic">Dominio Urbano</h1>
      <p className="text-lg mb-6 max-w-lg mx-auto font-medium">Estilo sin límites. Tecnología de punta en cada paso.</p>
      <button 
        onClick={onCTA}
        className="bg-card text-primary px-10 py-4 rounded-full font-black text-xl hover:scale-105 transition-transform shadow-2xl uppercase">
        Comprar ahora
      </button>
    </div>
  </section>
);