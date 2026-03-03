import { ShoppingBag, Search, Sun, Moon, Eye, ShoppingCart } from 'lucide-react';

export const Header = ({ theme, setTheme, cartCount, onSearch, onCheckout }) => (
  <header className="sticky top-0 z-50 shadow-md p-4 flex flex-wrap justify-between items-center gap-4 bg-card">
    <div className="flex items-center gap-2 font-bold text-2xl text-primary">
      <ShoppingBag size={28} />
      <span>KicksZone</span>
    </div>
    
    <div className="flex-grow max-w-md mx-4 relative">
      <input 
        type="text" 
        placeholder="Buscar calzado..." 
        onChange={(e) => onSearch(e.target.value)}
        className="w-full py-2 pl-10 pr-4 rounded-full border border-secondary/30 bg-background text-text-main outline-none focus:ring-2 focus:ring-primary/50"
      />
      <Search size={18} className="absolute left-3 top-2.5 opacity-50" />
    </div>

    <div className="flex items-center gap-4">
      <button onClick={onCheckout} className="relative p-2">
        <ShoppingCart size={24} />
        {cartCount > 0 && (
          <span className="absolute -top-1 -right-1 text-[10px] text-white font-bold rounded-full w-4 h-4 flex items-center justify-center bg-primary">
            {cartCount}
          </span>
        )}
      </button>

      <div className="flex gap-1 bg-black/5 dark:bg-white/5 p-1 rounded-full border border-secondary/20">
        <ThemeButton active={theme === 'light'} onClick={() => setTheme('light')} Icon={Sun} />
        <ThemeButton active={theme === 'dark'} onClick={() => setTheme('dark')} Icon={Moon} />
        <ThemeButton active={theme === 'colorblind'} onClick={() => setTheme('colorblind')} Icon={Eye} />
      </div>
    </div>
  </header>
);

const ThemeButton = ({ active, onClick, Icon }) => (
  <button onClick={onClick} className={`p-2 rounded-full transition-all ${active ? 'bg-primary text-white shadow-lg' : 'text-gray-400'}`}>
    <Icon size={16} />
  </button>
);