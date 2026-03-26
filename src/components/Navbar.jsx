import { BookOpen, LogOut, Smartphone } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const roleColors = {
  student: 'bg-orange-500',
  teacher: 'bg-emerald-600',
  official: 'bg-slate-700',
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-indigo-900 text-white px-6 py-3 flex justify-between items-center sticky top-0 z-50 shadow-lg">
      <div className="flex items-center gap-2.5">
        <div className="bg-orange-500 p-1.5 rounded-lg">
          <BookOpen size={20} />
        </div>
        <span className="text-xl font-black tracking-tight">TaRL-Bridge</span>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-indigo-800 rounded-full text-xs">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse inline-block" />
          Offline-First Mode
        </div>

        {user && (
          <div className="flex items-center gap-3 border-l border-indigo-700 pl-4">
            <div className="hidden sm:block text-right">
              <p className="text-xs font-semibold">{user.name}</p>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-widest ${roleColors[user.role]}`}>
                {user.role}
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 hover:bg-indigo-800 rounded-full transition-colors"
              title="Logout"
            >
              <LogOut size={18} />
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
