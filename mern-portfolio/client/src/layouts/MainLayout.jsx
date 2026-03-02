import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';

const MainLayout = () => (
  <div className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-900 dark:text-slate-100">
    <Navbar />
    <main className="mx-auto max-w-6xl px-4 py-10">
      <Outlet />
    </main>
  </div>
);

export default MainLayout;
