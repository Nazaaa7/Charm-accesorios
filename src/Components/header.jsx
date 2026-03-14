import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MdSearch, MdShoppingBag, MdPerson, MdDarkMode, MdLightMode, MdClose } from 'react-icons/md';
import { useTheme } from '../contexts/themeToggle';
import { useCart } from '../contexts/cartContext';
import logoImg from '../assets/img/logo.png';

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const { totalItems, cart, removeFromCart } = useCart();
  const navigate = useNavigate();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Manejar la búsqueda
  const handleSearch = (e) => {
    if (e.key === 'Enter' && searchTerm.trim()) {
      navigate(`/catalogo?search=${searchTerm}`);
      setSearchTerm(''); // Limpiar el input después de buscar
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-primary/20 bg-white/90 dark:bg-background-dark/90 backdrop-blur-md px-4 lg:px-20 py-3 transition-colors duration-300">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-3">
              <img src={logoImg} alt="Charm Logo" className="w-12 h-12 rounded-full object-cover shadow-sm border border-primary/30" />
              <h1 className="text-xl font-black tracking-tight text-slate-900 dark:text-slate-100 hidden sm:block" style={{fontFamily: "'Playfair Display', serif"}}>Charm Accesorios</h1>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              {/* Enlaces con Query Params */}
              <Link to="/catalogo?categoria=Maquillaje" className="text-sm font-semibold hover:text-primary transition-colors text-slate-700 dark:text-slate-300">Maquillaje</Link>
              <Link to="/catalogo?categoria=Accesorios" className="text-sm font-semibold hover:text-primary transition-colors text-slate-700 dark:text-slate-300">Accesorios</Link>
              <Link to="/catalogo?tag=Oferta" className="text-sm font-semibold text-primary">Ofertas</Link>
            </nav>
          </div>
          
          <div className="flex flex-1 justify-end items-center gap-4">
            <div className="relative hidden sm:block w-full max-w-xs">
              <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl" />
              <input 
                className="w-full rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 py-2 pl-10 pr-4 focus:ring-2 focus:ring-primary/50 text-sm outline-none text-slate-900 dark:text-slate-100 transition-all" 
                placeholder="Buscar (presiona Enter)..." 
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={handleSearch}
              />
            </div>
            <div className="flex items-center gap-2">
              {/* Botón que abre el carrito */}
              <button onClick={() => setIsCartOpen(true)} className="relative p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-primary/20 transition-colors">
                <MdShoppingBag className="text-xl" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] text-white font-bold shadow-sm">
                    {totalItems}
                  </span>
                )}
              </button>
              <button className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-primary/20 transition-colors hidden sm:block">
                <MdPerson className="text-xl" />
              </button>
              <button onClick={toggleTheme} className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-primary hover:bg-primary/20 transition-colors">
                {theme === 'light' ? <MdDarkMode className="text-xl" /> : <MdLightMode className="text-xl" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* PANEL LATERAL DEL CARRITO */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[60] flex justify-end">
          {/* Fondo oscuro para cerrar */}
          <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={() => setIsCartOpen(false)}></div>
          
          {/* Contenedor del panel */}
          <div className="relative w-full max-w-md bg-white dark:bg-slate-900 h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
            <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Tu Carrito ({totalItems})</h2>
              <button onClick={() => setIsCartOpen(false)} className="p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full">
                <MdClose className="text-2xl" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6">
              {cart.length === 0 ? (
                <p className="text-slate-500 text-center mt-10">Tu carrito está vacío.</p>
              ) : (
                <div className="flex flex-col gap-6">
                  {cart.map(item => (
                    <div key={item.id} className="flex gap-4 items-center">
                      <img src={item.img} alt={item.name} className="w-20 h-20 object-cover rounded-xl border border-slate-100 dark:border-slate-800" />
                      <div className="flex-1">
                        <h4 className="font-bold text-slate-900 dark:text-white text-sm line-clamp-1">{item.name}</h4>
                        <p className="text-slate-500 text-xs mt-1">Cant: {item.quantity} x ${item.price.toFixed(2)}</p>
                        <p className="text-primary font-bold mt-1">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} className="p-2 text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full">
                        <MdClose className="text-lg" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            {cart.length > 0 && (
              <div className="p-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
                <div className="flex justify-between mb-4">
                  <span className="font-bold text-slate-600 dark:text-slate-300">Total</span>
                  <span className="text-2xl font-black text-slate-900 dark:text-white">
                    ${cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2)}
                  </span>
                </div>
                <button className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-xl transition-all">
                  Finalizar Compra
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}