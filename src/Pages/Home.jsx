import { Link } from 'react-router-dom';
import { MdArrowForward, MdAutoAwesome, MdVerified, MdLocalShipping, MdHeadsetMic } from 'react-icons/md';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <div className="px-4 md:px-10 lg:px-40 py-6">
        <div className="flex min-h-[520px] flex-col gap-6 bg-cover bg-center bg-no-repeat rounded-2xl items-center justify-center p-8 relative overflow-hidden" 
             style={{ backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.6)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAQysQnsvTIEkAc2CBJiPfmHCwWhy06S9usqqsxGX3mBM6EpnFxNm7E_EXMwFtjGxkgCo0vrx_NclNLp3NGmX0rHUbiv7omtE3pioOa1g9Fn07D40ZcgFvAL3-LIQooBnRHsH40AHKLxazTBagsUGfN_0VL3N4ZKEGQTdKWfjRTYr4JutK7KNbRAOXHqRlqPj1ciK0k-h9Bs_USSgLHDDBNbW2UVtlN-DPXFMwWNoxi90ULXD7JJsyvQnv2bgpsNM8tlznrYEwbCikX")' }}>
          <div className="flex flex-col gap-4 text-center max-w-2xl z-10">
            <span className="text-primary font-bold tracking-widest uppercase text-sm drop-shadow-md">Nueva Colección 2024</span>
            <h1 className="text-white text-5xl md:text-6xl font-black leading-tight tracking-tight drop-shadow-lg" style={{fontFamily: "'Playfair Display', serif"}}>
              Elegancia en cada detalle
            </h1>
            <p className="text-slate-100 text-lg md:text-xl font-medium leading-relaxed drop-shadow-md">
              Descubre nuestra selección exclusiva de maquillaje profesional y accesorios diseñados para resaltar tu brillo natural.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 mt-6 z-10">
            <Link to="/catalogo" className="flex min-w-[160px] items-center justify-center rounded-xl h-12 px-8 bg-primary text-white text-base font-bold hover:bg-primary-dark transition-all shadow-lg shadow-primary/30">
              Ver Colección
            </Link>
            <Link to="/catalogo?tag=Nuevo" className="flex min-w-[160px] items-center justify-center rounded-xl h-12 px-8 bg-white/20 backdrop-blur-md text-white border border-white/40 text-base font-bold hover:bg-white/30 transition-all shadow-lg">
              Explorar Novedades
            </Link>
          </div>
        </div>
      </div>

      {/* Categories Section */}
      <div className="px-4 md:px-10 lg:px-40 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="text-slate-900 dark:text-slate-100 text-3xl font-black leading-tight tracking-tight" style={{fontFamily: "'Playfair Display', serif"}}>Categorías Destacadas</h2>
            <div className="h-1.5 w-20 bg-primary mt-3 rounded-full"></div>
          </div>
          <Link to="/catalogo" className="text-primary font-bold text-sm hover:text-primary-dark flex items-center gap-1 transition-colors">
            Ver todas <MdArrowForward className="text-lg" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link to="/catalogo?categoria=Maquillaje" className="group relative overflow-hidden rounded-2xl aspect-[4/5] bg-cover bg-center flex flex-col justify-end p-8 shadow-sm hover:shadow-xl transition-all" 
               style={{ backgroundImage: 'linear-gradient(0deg, rgba(34, 16, 25, 0.9) 0%, rgba(34, 16, 25, 0) 70%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuDeYmAmVUauCKw4c1gZz11n1q2Htswh__JaJW40HNsKKygNo4Lap7K45ecwXNcrs-uIMrqY-rbnBOIY0IR2XY2wXQ03KisZ62qryYk3SBjRtCXdRo0QFuWouktj4JPwaB4cnci1WGUX6qIosCtaYzJtIj3SIYDcjZDwxlptxK0I_5oRqEAiPo8kIR85TAyvyuVGBOPInNTPV3p5y1YulOoFSfQUnkOKe-kyq58gXXF4eNHxZbBwXnKDPl9AAYVQginrEY-Du7QTX0Qz")' }}>
            <div className="translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
              <p className="text-white text-2xl font-bold" style={{fontFamily: "'Playfair Display', serif"}}>Maquillaje Pro</p>
              <p className="text-primary-100 text-sm opacity-0 group-hover:opacity-100 transition-opacity mt-1">Ver productos premium</p>
            </div>
          </Link>
          
          <Link to="/catalogo?categoria=Accesorios" className="group relative overflow-hidden rounded-2xl aspect-[4/5] bg-cover bg-center flex flex-col justify-end p-8 shadow-sm hover:shadow-xl transition-all" 
               style={{ backgroundImage: 'linear-gradient(0deg, rgba(34, 16, 25, 0.9) 0%, rgba(34, 16, 25, 0) 70%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuCdr9YbNMNJ6baJiz0NzfoUYNgX8wc-etYje1fBKvABbQD0veDQMoXk3sy8ARKmla1Pke-xEcRINHksO4mTlburX49Cq5ax6sB0anzU7BZtGc8B3o8NfxpchER9wcCe212Fu4JVIpmnlQB8O5blCFdmQwtZYsNeiBO2-b-XVFYXWZGneEylUw7gqXSlE-AGFwRf82_D-Tt-2Tm7bPEKTtbpTRD4HIG5dRZeumNWnpbfA8LLKkPV_eol4IFPTYzTOZEqEn5Ebbbv8zjk")' }}>
            <div className="translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
              <p className="text-white text-2xl font-bold" style={{fontFamily: "'Playfair Display', serif"}}>Accesorios Chic</p>
              <p className="text-primary-100 text-sm opacity-0 group-hover:opacity-100 transition-opacity mt-1">Joyas y complementos</p>
            </div>
          </Link>
          
          <Link to="/catalogo?tag=Oferta" className="group relative overflow-hidden rounded-2xl aspect-[4/5] bg-cover bg-center flex flex-col justify-end p-8 shadow-sm hover:shadow-xl transition-all" 
               style={{ backgroundImage: 'linear-gradient(0deg, rgba(34, 16, 25, 0.9) 0%, rgba(34, 16, 25, 0) 70%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuCHkRpmXp80Q2LMtC3T7wQl782qSt33ozb0z6zS6xiSMZKXr_D-d9SiTJYzTBPaNEJwSyrMpoVzYJ9CaHl9vVuKy4uf99isPay_C832q_Pfe3uwRfxROyANVcLgO6DfTAOdq-QEK4SaG1_1gmvOL0ie-lChs4HpGgMrKYKfhZbk7KZnpXpr3fxaNPGKnBGU751DGtrSNMJS-Ze3XlkCNIshJ9J9yyMgTRKe1d1rcPJAvJUJw5YedL207YF-0jzbf5Iqebd762Fnn_B7")' }}>
            <div className="translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
              <p className="text-white text-2xl font-bold" style={{fontFamily: "'Playfair Display', serif"}}>Novedades</p>
              <p className="text-primary-100 text-sm opacity-0 group-hover:opacity-100 transition-opacity mt-1">Tendencias de temporada</p>
            </div>
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="px-4 md:px-10 lg:px-40 py-20 bg-primary/5 dark:bg-slate-900/50 border-y border-primary/10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <h2 className="text-slate-900 dark:text-slate-100 text-4xl font-black leading-tight tracking-tight" style={{fontFamily: "'Playfair Display', serif"}}>La Experiencia Charm</h2>
              <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">Calidad y sofisticación en cada producto que ofrecemos. Nos dedicamos a encontrar las mejores marcas para tu cuidado personal y tu estilo único.</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex gap-4 rounded-2xl border border-white/50 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm p-6 shadow-sm hover:shadow-md hover:border-primary/30 transition-all">
                <MdAutoAwesome className="text-primary text-4xl shrink-0" />
                <div className="flex flex-col gap-1">
                  <h3 className="text-slate-900 dark:text-slate-100 font-bold">Calidad Premium</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm">Selección rigurosa.</p>
                </div>
              </div>
              
              <div className="flex gap-4 rounded-2xl border border-white/50 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm p-6 shadow-sm hover:shadow-md hover:border-primary/30 transition-all">
                <MdVerified className="text-primary text-4xl shrink-0" />
                <div className="flex flex-col gap-1">
                  <h3 className="text-slate-900 dark:text-slate-100 font-bold">Diseño Exclusivo</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm">Piezas únicas.</p>
                </div>
              </div>
              
              <div className="flex gap-4 rounded-2xl border border-white/50 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm p-6 shadow-sm hover:shadow-md hover:border-primary/30 transition-all">
                <MdLocalShipping className="text-primary text-4xl shrink-0" />
                <div className="flex flex-col gap-1">
                  <h3 className="text-slate-900 dark:text-slate-100 font-bold">Envío Express</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm">Tiempo récord.</p>
                </div>
              </div>
              
              <div className="flex gap-4 rounded-2xl border border-white/50 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm p-6 shadow-sm hover:shadow-md hover:border-primary/30 transition-all">
                <MdHeadsetMic className="text-primary text-4xl shrink-0" />
                <div className="flex flex-col gap-1">
                  <h3 className="text-slate-900 dark:text-slate-100 font-bold">Soporte 24/7</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm">Estamos para ti.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800">
            <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent mix-blend-overlay"></div>
            <img alt="Luxury beauty product" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4F6cLKo5V3jm5lIbhKwukKyzJlrQgguUF9qM1VWo7svxk_eChVh06Yw_PFuX_X6CfZZg_nkiYgvQoh6aNOkplbPVihiibQOqTxb8Y_YDbn0wogr4vGk5OHxl6_7MPoqSO7DjyAHZIiYMQR5-oqGBntMVlM3mqTT1u9tUltoBGX_6j5qdAxPfjdvs9kKhBFg6sl5OLx0yVTgYhopjejfGsiXTuCg5cfeHpioYmjDdRZdPgrbTPXzLjdp9oylaOp0xZqI8qaSxdiw0L" />
          </div>
        </div>
      </div>

      {/* CTA Newsletter */}
      <div className="px-4 md:px-10 lg:px-40 py-24">
        <div className="bg-gradient-to-r from-primary to-primary-dark rounded-3xl p-10 md:p-16 flex flex-col lg:flex-row items-center justify-between gap-10 shadow-xl shadow-primary/20 relative overflow-hidden">
          {/* Elementos decorativos de fondo */}
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
          <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
          
          <div className="text-center lg:text-left z-10 relative">
            <h2 className="text-white text-3xl md:text-4xl font-black mb-3" style={{fontFamily: "'Playfair Display', serif"}}>Únete al Club Charm</h2>
            <p className="text-white/90 text-lg md:text-xl max-w-md">Recibe 15% de descuento en tu primera compra y entérate de nuestras exclusivas antes que nadie.</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto z-10 relative">
            <input 
              className="rounded-xl border-none px-6 py-4 min-w-[300px] focus:ring-4 focus:ring-white/30 text-slate-900 outline-none shadow-inner" 
              placeholder="Tu correo electrónico" 
              type="email" 
            />
            <button className="bg-slate-900 text-white font-bold px-8 py-4 rounded-xl hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
              Suscribirme
            </button>
          </div>
        </div>
      </div>
    </>
  );
}