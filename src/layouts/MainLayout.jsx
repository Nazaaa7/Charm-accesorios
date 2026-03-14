import { Outlet } from 'react-router-dom';
import Header from '../Components/header';
import Footer from '../Components/footer';

export default function MainLayout() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display transition-colors duration-300">
      <Header />
      <main className="flex-1">
        <Outlet /> 
      </main>
      <Footer />
    </div>
  );
}