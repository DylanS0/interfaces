import { useState } from 'react';

export const Footer = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes('@')) {
      setError(true);
    } else {
      setError(false);
      alert("¡Suscrito correctamente!");
      setEmail('');
    }
  };

  return (
    <footer className="bg-card border-t border-secondary/10 pt-16 pb-8 px-6 text-center">
      <div className="max-w-md mx-auto mb-12">
        <h3 className="text-2xl font-black mb-4 text-primary italic">SÉ EL PRIMERO EN ENTERARTE</h3>
        <form onSubmit={handleSubmit} className="relative">
          <div className={`flex p-1 rounded-2xl border-2 transition-colors bg-background ${error ? 'border-red-500' : 'border-secondary/20'}`}>
            <input 
              type="text" 
              placeholder="Email para ofertas" 
              className="flex-grow bg-transparent px-4 py-2 outline-none"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(false); }}
            />
            <button className="bg-secondary text-white px-6 py-2 rounded-xl font-bold uppercase text-sm">Unirse</button>
          </div>
          {error && <p className="text-red-500 text-xs mt-2 font-bold flex items-center justify-center gap-1">❌ Ingresa un correo electrónico válido</p>}
        </form>
      </div>
      <p className="text-xs opacity-40 font-bold uppercase tracking-widest">© 2026 KicksZone Global S.A.</p>
    </footer>
  );
};