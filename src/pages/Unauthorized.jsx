import { ShieldOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Unauthorized() {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="text-center space-y-4 max-w-sm">
        <div className="inline-flex p-4 bg-red-100 rounded-2xl">
          <ShieldOff className="text-red-500" size={32} />
        </div>
        <h2 className="text-2xl font-black text-slate-800">Access Denied</h2>
        <p className="text-slate-500 text-sm">
          Your role (<span className="font-bold text-slate-700">{user?.role}</span>) does not have permission to view this page.
        </p>
        <button
          onClick={() => navigate(-1)}
          className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold shadow-sm"
        >
          Go Back
        </button>
      </div>
    </div>
  );
}
