import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FiMoon, FiSun } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
];

const Navbar = () => {
  const { darkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/admin/login');
  };

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/80 backdrop-blur dark:border-slate-700 dark:bg-slate-900/80">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/" className="text-xl font-bold text-brand-600 dark:text-brand-500">
          Portfolio
        </Link>

        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-3 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-sm font-medium transition ${
                    isActive ? 'text-brand-600 dark:text-brand-400' : 'text-slate-600 dark:text-slate-300'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to={token ? '/admin/dashboard' : '/admin/login'}
              className="text-sm font-medium text-slate-600 dark:text-slate-300"
            >
              Admin
            </NavLink>
            {token && (
              <button onClick={logout} className="text-sm text-red-500">
                Logout
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-full border border-slate-300 p-2 dark:border-slate-600"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <FiSun /> : <FiMoon />}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
