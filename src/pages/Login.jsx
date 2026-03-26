import { BookOpen, Users, Settings, BarChart3, ChevronRight, WifiOff } from 'lucide-react';
import { useAuth, ROLES } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const personas = [
  {
    role: ROLES.STUDENT,
    name: 'Arjun Singh',
    label: 'Student Portal',
    desc: 'Self-paced learning & Saathi AI',
    icon: <Users size={20} className="text-indigo-600" />,
    iconBg: 'bg-indigo-100 group-hover:bg-indigo-200',
    border: 'hover:border-indigo-500 hover:bg-indigo-50',
    arrow: 'group-hover:text-indigo-600',
    path: '/student',
  },
  {
    role: ROLES.TEACHER,
    name: 'Mrs. Verma',
    label: 'Teacher Portal',
    desc: 'Multigrade roster & diagnostics',
    icon: <Settings size={20} className="text-orange-600" />,
    iconBg: 'bg-orange-100 group-hover:bg-orange-200',
    border: 'hover:border-orange-500 hover:bg-orange-50',
    arrow: 'group-hover:text-orange-600',
    path: '/teacher',
  },
  {
    role: ROLES.OFFICIAL,
    name: 'Director Sinha',
    label: 'Official Dashboard',
    desc: 'District analytics & resource deployment',
    icon: <BarChart3 size={20} className="text-slate-700" />,
    iconBg: 'bg-slate-100 group-hover:bg-slate-200',
    border: 'hover:border-slate-700 hover:bg-slate-50',
    arrow: 'group-hover:text-slate-700',
    path: '/official',
  },
];

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (persona) => {
    login(persona.role, persona.name);
    navigate(persona.path);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl border border-slate-100 p-8 space-y-8">
        <div className="text-center">
          <div className="inline-flex p-4 bg-orange-100 rounded-2xl mb-4">
            <BookOpen className="text-orange-600" size={32} />
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">TaRL-Bridge</h1>
          <p className="text-slate-500 mt-2 text-sm">Bridging the Literacy Floor for Rural India</p>
        </div>

        <div className="space-y-3">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Select Prototype Persona</p>

          {personas.map(p => (
            <button
              key={p.role}
              onClick={() => handleLogin(p)}
              className={`w-full flex items-center justify-between p-4 border border-slate-200 rounded-xl transition-all group ${p.border}`}
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg transition-colors ${p.iconBg}`}>{p.icon}</div>
                <div className="text-left">
                  <p className="font-bold text-slate-800 text-sm">{p.label}</p>
                  <p className="text-xs text-slate-500 italic">{p.desc}</p>
                </div>
              </div>
              <ChevronRight size={18} className={`text-slate-300 transition-colors ${p.arrow}`} />
            </button>
          ))}
        </div>

        <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl">
          <WifiOff size={16} className="text-slate-400 shrink-0 mt-0.5" />
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Running in <span className="font-bold">Offline-First Mode</span>. Data is stored locally and syncs automatically when network is detected.
          </p>
        </div>
      </div>
    </div>
  );
}
