import { useState } from 'react';
import { Mic, Smartphone, Users, LayoutDashboard, ClipboardCheck, ChevronRight, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const initialStudents = [
  { id: 1, name: 'Arjun S.', grade: 'III', level: 'Word', status: 'Rising', lastTested: '2 days ago' },
  { id: 2, name: 'Priya K.', grade: 'IV', level: 'Letter', status: 'Stagnant', lastTested: '14 days ago' },
  { id: 3, name: 'Rahul M.', grade: 'V', level: 'Story', status: 'Advanced', lastTested: 'Today' },
  { id: 4, name: 'Sita R.', grade: 'III', level: 'Para', status: 'Rising', lastTested: '5 days ago' },
  { id: 5, name: 'Mohan D.', grade: 'IV', level: 'Letter', status: 'Stagnant', lastTested: '10 days ago' },
  { id: 6, name: 'Kavya T.', grade: 'V', level: 'Word', status: 'Rising', lastTested: '3 days ago' },
];

const levelColors = {
  Story: 'bg-green-100 text-green-700',
  Para: 'bg-blue-100 text-blue-700',
  Word: 'bg-indigo-100 text-indigo-700',
  Letter: 'bg-red-100 text-red-700',
};

function DiagnosticModal({ onClose }) {
  const [step, setStep] = useState(0);
  const steps = ['Recording...', 'Analyzing speech...', 'Updating roster...', 'Done!'];

  const run = () => {
    if (step < steps.length - 1) {
      setTimeout(() => setStep(s => s + 1), 1200);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-8 max-w-sm w-full shadow-2xl space-y-6">
        <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <Mic className="text-indigo-600" size={22} /> Rapid Diagnostic
        </h3>
        <p className="text-sm text-slate-500">AI will process the child's reading against NIPUN Bharat Lakshyas.</p>

        <div className="space-y-3">
          {steps.map((s, i) => (
            <div key={i} className={`flex items-center gap-3 p-3 rounded-lg transition-all ${i <= step ? 'bg-indigo-50' : 'bg-slate-50'}`}>
              <CheckCircle size={18} className={i <= step ? 'text-indigo-600' : 'text-slate-300'} />
              <span className={`text-sm font-medium ${i <= step ? 'text-indigo-800' : 'text-slate-400'}`}>{s}</span>
            </div>
          ))}
        </div>

        <div className="flex gap-3">
          {step < steps.length - 1 ? (
            <button onClick={run} className="flex-1 py-3 bg-indigo-600 text-white rounded-xl font-bold">
              {step === 0 ? 'Start Recording' : 'Continue'}
            </button>
          ) : (
            <button onClick={onClose} className="flex-1 py-3 bg-green-600 text-white rounded-xl font-bold">
              Roster Updated ✓
            </button>
          )}
          <button onClick={onClose} className="px-4 py-3 border border-slate-200 rounded-xl text-slate-600 font-medium">Cancel</button>
        </div>
      </div>
    </div>
  );
}

function LevelDistribution({ students }) {
  const levels = ['Letter', 'Word', 'Para', 'Story'];
  const counts = levels.map(l => ({ level: l, count: students.filter(s => s.level === l).length }));
  const max = Math.max(...counts.map(c => c.count));

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
      <h3 className="font-bold text-slate-700 mb-4 flex items-center gap-2">
        <LayoutDashboard size={18} className="text-indigo-500" /> Competency Distribution
      </h3>
      <div className="flex items-end gap-3 h-28">
        {counts.map(({ level, count }) => (
          <div key={level} className="flex-1 flex flex-col items-center gap-1">
            <span className="text-xs font-bold text-slate-600">{count}</span>
            <div
              className={`w-full rounded-t-lg transition-all ${levelColors[level].split(' ')[0]}`}
              style={{ height: `${(count / max) * 80}px` }}
            />
            <span className="text-[10px] font-bold text-slate-500 uppercase">{level}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TeacherDashboard() {
  const { user } = useAuth();
  const [students] = useState(initialStudents);
  const [showDiag, setShowDiag] = useState(false);
  const [filter, setFilter] = useState('All');

  const levels = ['All', 'Letter', 'Word', 'Para', 'Story'];
  const filtered = filter === 'All' ? students : students.filter(s => s.level === filter);
  const stagnant = students.filter(s => s.status === 'Stagnant');

  return (
    <div className="max-w-6xl mx-auto p-4 pb-16 space-y-6">
      {showDiag && <DiagnosticModal onClose={() => setShowDiag(false)} />}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Classroom Roster</h2>
          <p className="text-slate-500 text-sm">Managing Std III–V (Multigrade) · {user?.name}</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setShowDiag(true)}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium shadow-sm text-sm"
          >
            <Mic size={16} /> Rapid Diagnostic
          </button>
          <button className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-lg font-medium text-slate-700 shadow-sm text-sm">
            <Smartphone size={16} /> Manage Tablets
          </button>
        </div>
      </div>

      {/* Alert Banner */}
      {stagnant.length > 0 && (
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 flex items-center gap-3">
          <ClipboardCheck className="text-orange-500 shrink-0" size={20} />
          <p className="text-sm text-orange-800 font-medium">
            {stagnant.length} student{stagnant.length > 1 ? 's' : ''} stagnating at Literacy Floor — intervention recommended.
          </p>
          <button className="ml-auto text-xs font-bold text-orange-600 hover:underline whitespace-nowrap">View All</button>
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Roster Table */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex flex-wrap gap-2 items-center justify-between">
            <span className="text-sm font-bold text-slate-700">Students ({filtered.length})</span>
            <div className="flex gap-1 flex-wrap">
              {levels.map(l => (
                <button
                  key={l}
                  onClick={() => setFilter(l)}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                    filter === l ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-bold tracking-wider">
                <tr>
                  <th className="px-5 py-3">Student</th>
                  <th className="px-5 py-3">Grade</th>
                  <th className="px-5 py-3">ASER Level</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map(s => (
                  <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-5 py-4">
                      <p className="font-bold text-slate-800 text-sm">{s.name}</p>
                      <p className="text-xs text-slate-400">Tested: {s.lastTested}</p>
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600 font-medium">Std {s.grade}</td>
                    <td className="px-5 py-4">
                      <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${levelColors[s.level]}`}>
                        {s.level}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`text-xs font-semibold ${s.status === 'Stagnant' ? 'text-orange-600' : s.status === 'Advanced' ? 'text-green-600' : 'text-indigo-600'}`}>
                        {s.status}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <button className="text-indigo-500 hover:text-indigo-700 transition-colors">
                        <ChevronRight size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Panel */}
        <div className="space-y-4">
          <LevelDistribution students={students} />

          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 space-y-4">
            <h3 className="font-bold text-slate-700">Instructional Split</h3>

            <div className="p-4 border-l-4 border-indigo-600 bg-indigo-50 rounded-r-lg">
              <p className="text-[10px] font-bold text-indigo-900 uppercase tracking-wider">Your Focus Now</p>
              <p className="text-sm font-semibold text-indigo-700 mt-1">Manual Reading — Letter Level</p>
              <div className="flex items-center gap-2 mt-2">
                <Users size={13} className="text-indigo-400" />
                <span className="text-xs text-indigo-600">
                  {students.filter(s => s.level === 'Letter').length} Students
                </span>
              </div>
            </div>

            <div className="p-4 border-l-4 border-emerald-500 bg-emerald-50 rounded-r-lg">
              <p className="text-[10px] font-bold text-emerald-900 uppercase tracking-wider">Autopilot Path</p>
              <p className="text-sm font-semibold text-emerald-700 mt-1">Interactive Stories — App Mode</p>
              <div className="flex items-center gap-2 mt-2">
                <Smartphone size={13} className="text-emerald-400" />
                <span className="text-xs text-emerald-600">
                  {students.filter(s => s.level !== 'Letter').length} Students on App
                </span>
              </div>
            </div>

            <div className="pt-2">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-500 font-medium">Weekly Goal</span>
                <span className="font-bold text-indigo-600">72%</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full">
                <div className="bg-indigo-600 h-full w-[72%] rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
