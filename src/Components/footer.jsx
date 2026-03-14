import { MdPublic, MdShare, MdEmail, MdLocationOn, MdPhone, MdSend } from 'react-icons/md';
import logoImg from '../assets/img/logo.png';

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-primary/20 bg-white dark:bg-background-dark py-12 px-4 lg:px-20 transition-colors duration-300">
      <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-3 mb-6">
            <img src={logoImg} alt="Charm Logo" className="w-14 h-14 rounded-full object-cover shadow-sm border border-primary/30" />
            <span className="text-xl font-black tracking-tight text-slate-900 dark:text-slate-100" style={{fontFamily: "'Playfair Display', serif"}}>Charm Accesorios</span>
          </div>
          <p className="text-sm text-slate-500 leading-relaxed">
            Redefiniendo la belleza a través de accesorios elegantes y maquillaje de alta gama para la mujer contemporánea.
          </p>
          <div className="flex gap-4 mt-4">
            <a className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full text-primary hover:bg-primary hover:text-white transition-colors" href="#"><MdPublic className="text-lg" /></a>
            <a className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full text-primary hover:bg-primary hover:text-white transition-colors" href="#"><MdShare className="text-lg" /></a>
            <a className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full text-primary hover:bg-primary hover:text-white transition-colors" href="#"><MdEmail className="text-lg" /></a>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-4">Explorar</h4>
          <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
            <li><a className="hover:text-primary transition-colors" href="#">Nuevas Colecciones</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">Best Sellers</a></li>
            <li><a className="hover:text-primary transition-colors" href="#">Nuestras Joyas</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-4">Contacto</h4>
          <ul className="flex flex-col gap-3 text-sm text-slate-600 dark:text-slate-400">
            <li className="flex items-center gap-2"><MdLocationOn className="text-primary text-lg" /> Calle de la Elegancia 123</li>
            <li className="flex items-center gap-2"><MdPhone className="text-primary text-lg" /> +1 234 567 890</li>
            <li className="flex items-center gap-2"><MdEmail className="text-primary text-lg" /> info@charmaccesorios.com</li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-4">Suscríbete</h4>
          <p className="text-xs text-slate-500 mb-4">Recibe ofertas exclusivas en tu correo.</p>
          <div className="flex gap-2">
            <input 
              className="w-full rounded-lg border-slate-200 dark:border-slate-700 bg-transparent px-4 py-2 text-sm focus:ring-primary focus:border-primary outline-none" 
              placeholder="Email" 
              type="email"
            />
            <button className="rounded-lg bg-primary px-4 py-2 text-white hover:bg-primary/90 transition-colors">
              <MdSend className="text-xl" />
            </button>
          </div>
        </div>
      </div>
      
      <div className="mx-auto max-w-7xl mt-12 pt-8 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
        <p>© {new Date().getFullYear()} Charm Accesorios. Todos los derechos reservados.</p>
        <div className="flex gap-6">
          <a className="hover:text-primary transition-colors" href="#">Términos de Servicio</a>
          <a className="hover:text-primary transition-colors" href="#">Privacidad</a>
        </div>
      </div>
    </footer>
  );
}