import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom'; // 👈 Agregamos useLocation
import { products } from '../database/db'; 
import { useCart } from '../contexts/cartContext';
import { MdFavorite, MdAddShoppingCart, MdTune, MdChevronRight } from 'react-icons/md';

export default function Catalog() {
  const { addToCart } = useCart();
  const location = useLocation(); // Leemos la URL actual
  
  const [activeCategory, setActiveCategory] = useState('Todas');
  const [priceRange, setPriceRange] = useState(500);
  const [activeSearch, setActiveSearch] = useState('');

  // Efecto para leer los parámetros de la URL cada vez que cambia
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const categoryParam = searchParams.get('categoria');
    const searchParam = searchParams.get('search');
    
    if (categoryParam) {
      setActiveCategory(categoryParam);
    }
    if (searchParam) {
      setActiveSearch(searchParam.toLowerCase());
    } else {
      setActiveSearch(''); // Limpiar búsqueda si no hay parámetro
    }
  }, [location.search]);

  // Lógica de filtrado MUCHO más poderosa
  const filteredProducts = products.filter(product => {
    const isCategoryMatch = activeCategory === 'Todas' || product.category === activeCategory;
    const isPriceMatch = product.price <= priceRange;
    
    // Si hay una búsqueda activa, comprobamos que el nombre o descripción incluya el texto
    const isSearchMatch = activeSearch === '' || 
                          product.name.toLowerCase().includes(activeSearch) || 
                          product.desc.toLowerCase().includes(activeSearch);
                          
    return isCategoryMatch && isPriceMatch && isSearchMatch;
  });

  const categories = ['Todas', 'Collares', 'Anillos', 'Relojes', 'Accesorios', 'Maquillaje'];

  return (
    <div className="mx-auto w-full max-w-7xl px-4 lg:px-20 py-8">
      {/* Header & Sort */}
      <div className="mb-8">
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-4">
          <Link to="/" className="hover:text-primary">Inicio</Link>
          <MdChevronRight className="text-lg" />
          <span className="font-medium text-slate-900 dark:text-slate-100">Catálogo</span>
        </nav>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">Nuestros Productos</h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400">Mostrando {filteredProducts.length} resultados</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 shrink-0">
          <div className="sticky top-24 space-y-8 rounded-2xl bg-white dark:bg-slate-900 p-6 border border-slate-100 dark:border-slate-800 shadow-sm">
            <div>
              <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white mb-6 border-b border-slate-100 dark:border-slate-800 pb-4">
                <MdTune className="text-primary text-xl" /> Filtros
              </h3>
              
              <div className="mb-8">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Categoría</h4>
                <div className="space-y-3">
                  {categories.map((cat) => (
                    <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                      <input 
                        type="radio" 
                        name="category"
                        checked={activeCategory === cat}
                        onChange={() => setActiveCategory(cat)}
                        className="rounded-full border-slate-300 text-primary focus:ring-primary h-4 w-4" 
                      />
                      <span className={`text-sm font-medium transition-colors ${activeCategory === cat ? 'text-primary' : 'text-slate-600 dark:text-slate-400 group-hover:text-primary'}`}>
                        {cat}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Precio Máximo: ${priceRange}</h4>
                <input 
                  type="range" 
                  min="0" 
                  max="500" 
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="w-full accent-primary h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer" 
                />
                <div className="flex justify-between mt-2 text-xs font-bold text-slate-400">
                  <span>$0</span><span>$500+</span>
                </div>
              </div>
            </div>
            <button 
              onClick={() => { setActiveCategory('Todas'); setPriceRange(500); }}
              className="w-full rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 py-3 text-sm font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
            >
              Limpiar Filtros
            </button>
          </div>
        </aside>

        {/* Product Grid */}
        <section className="flex-1">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
              <p className="text-slate-500">No se encontraron productos con estos filtros.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <div key={product.id} className="group relative flex flex-col rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:border-primary/30 transition-all overflow-hidden shadow-sm hover:shadow-xl">
                  <div className="relative aspect-square w-full overflow-hidden bg-slate-50 dark:bg-slate-800 p-4">
                    <Link to={`/producto/${product.id}`} className="block w-full h-full">
                      <img alt={product.name} src={product.img} className="h-full w-full object-contain mix-blend-multiply dark:mix-blend-normal group-hover:scale-110 transition-transform duration-500" />
                    </Link>
                    <button className="absolute top-4 right-4 h-9 w-9 rounded-full bg-white/90 dark:bg-slate-800/90 text-slate-400 flex items-center justify-center hover:text-primary transition-colors shadow-sm">
                      <MdFavorite className="text-xl" />
                    </button>
                    {product.tag && (
                      <div className={`absolute top-4 left-4 rounded-full px-3 py-1 text-[10px] font-bold text-white uppercase tracking-wider ${product.tag === 'Oferta' ? 'bg-slate-900 dark:bg-black' : 'bg-primary'}`}>
                        {product.tag}
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col p-5">
                    <p className="text-[10px] uppercase font-bold text-slate-400 mb-1">{product.category}</p>
                    <Link to={`/producto/${product.id}`}>
                      <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 group-hover:text-primary transition-colors line-clamp-1">{product.name}</h3>
                    </Link>
                    <div className="mt-4 flex items-end justify-between">
                      <div className="flex flex-col">
                        {product.oldPrice && <span className="text-xs text-slate-400 line-through font-semibold">${product.oldPrice.toFixed(2)}</span>}
                        <span className="text-xl font-black text-slate-900 dark:text-white">${product.price.toFixed(2)}</span>
                      </div>
                      {/* 👈 BOTÓN FUNCIONAL */}
                      <button 
                        onClick={() => addToCart(product)}
                        className="flex items-center justify-center h-10 w-10 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all"
                        title="Agregar al carrito"
                      >
                        <MdAddShoppingCart className="text-xl" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}