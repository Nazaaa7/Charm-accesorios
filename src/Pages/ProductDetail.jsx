import { useParams, Link } from 'react-router-dom';
import { products } from '../database/db'; // Ajusté la ruta de importación si usaste 'data' como te sugerí
import { MdShare, MdStar, MdStarHalf, MdShoppingCart, MdLocalShipping, MdChevronRight } from 'react-icons/md';
import { useState } from 'react'; 
import { useCart } from '../contexts/cartContext'; 

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));
  
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const handleDecrease = () => setQuantity(prev => prev > 1 ? prev - 1 : 1);
  const handleIncrease = () => setQuantity(prev => prev + 1);

  if (!product) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4">Producto no encontrado</h2>
        <Link to="/catalogo" className="bg-primary text-white px-6 py-2 rounded-lg font-semibold hover:bg-primary-dark transition-colors">Volver al Catálogo</Link>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col items-center py-8 px-4 md:px-20 w-full">
      <div className="flex flex-col md:flex-row max-w-[1200px] w-full gap-12">
        
        {/* IMAGEN DEL PRODUCTO */}
        <div className="flex-1">
          <div className="sticky top-24">
            <div 
              className="w-full aspect-[4/5] bg-center bg-no-repeat bg-contain md:bg-cover rounded-2xl shadow-sm border border-primary/10 bg-white dark:bg-slate-900" 
              style={{ backgroundImage: `url("${product.img}")`, mixBlendMode: 'normal' }} 
            ></div>
          </div>
        </div>

        {/* INFO DEL PRODUCTO */}
        <div className="flex-1 flex flex-col gap-6">
          <nav className="flex text-sm text-slate-500 gap-2 items-center">
            <Link to="/catalogo" className="hover:text-primary transition-colors">Catálogo</Link>
            <MdChevronRight className="text-lg" />
            <span className="text-slate-900 dark:text-slate-100 font-medium">{product.category}</span>
          </nav>
          
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-start">
              <h1 className="text-slate-900 dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-tight">
                {product.name}
              </h1>
              <button className="p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-full transition-colors">
                <MdShare className="text-2xl" />
              </button>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="flex text-yellow-400 text-lg">
                <MdStar /><MdStar /><MdStar /><MdStar /><MdStarHalf />
              </div>
              <span className="text-slate-500 text-sm font-medium">(124 reseñas)</span>
            </div>
            
            <div className="flex items-end gap-3 mt-4">
              <p className="text-primary text-4xl font-black">${product.price.toFixed(2)}</p>
              {product.oldPrice && (
                <p className="text-slate-400 line-through text-xl font-semibold mb-1">${product.oldPrice.toFixed(2)}</p>
              )}
            </div>
          </div>
          
          <div className="h-px bg-slate-200 dark:bg-slate-800 w-full"></div>
          
          <p className="text-slate-600 dark:text-slate-400 text-base leading-relaxed">
            {product.fullDesc}
          </p>

          {/* CANTIDAD Y BOTÓN DE CARRITO */}
          <div className="flex flex-col gap-4 mt-6">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden h-14 bg-white dark:bg-slate-900 w-full sm:w-auto">
                <button onClick={handleDecrease} className="px-6 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold h-full text-lg transition-colors">-</button>
                <span className="px-4 font-bold text-slate-900 dark:text-white min-w-[50px] text-center text-lg">{quantity}</span>
                <button onClick={handleIncrease} className="px-6 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold h-full text-lg transition-colors">+</button>
              </div>
              
              <button 
                onClick={() => {
                  addToCart(product, quantity);
                  // Opcional: Podrías agregar un pequeño alert o toast aquí para confirmar
                }}
                className="flex-1 w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 px-8 rounded-xl transition-all flex items-center justify-center gap-3 shadow-lg shadow-primary/30"
              >
                <MdShoppingCart className="text-2xl" /> 
                <span className="text-lg">Agregar al Carrito</span>
              </button>
            </div>
            
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 flex items-center justify-center sm:justify-start gap-2 mt-4 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
              <MdLocalShipping className="text-xl text-primary" /> 
              Envío gratis a todo el país en compras superiores a $50.00
            </p>
          </div>
          
        </div>
      </div>
    </div>
  );
}