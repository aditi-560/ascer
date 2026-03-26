import { useState } from 'react';
import { Users, TrendingUp, ClipboardCheck, Award, Map, BarChart3, ChevronRight, RefreshCw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const blocks = [
  { name: 'Bodhi Gaya', perf: 42, alert: 'High Subtraction Deficit', schools: 18, students: 4200 },
  { name: 'Sherghati', perf: 58, alert: 'Teacher Stagnation', schools: 12, students: 2800 },
  { name: 'Dobhi', perf: 81, alert: 'On Track', schools: 9, students: 2100 },
  { name: 'Imamganj', perf: 35, alert: 'Critical — Needs TLM', schools: 14, students: 3100 },
  { name: 'Gurua', perf: 67, alert: 'Moderate Progress', schools: 11, students: 2600 },
];

const monthlyData = [32, 38, 35, 45, 52, 58, 65, 70, 74, 78, 82, 84];
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function StatCard({ label, value, icon, color, sub }) {
  const colorMap = {
    blue: 'bg-blue-50 text-blue-600',
    emerald: 'bg-emerald-50 text-emerald-600',
    orange: 'bg-orange-50 text-orange-600',
    indigo: 'bg-indigo-50 text-indigo-600',
  };
  return (
    <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm">
      <div className={`inline-flex p-2 rounded-lg mb-3 ${colorMap[color]}`}>{icon}</div>
      <p className="text-slate-500 text-xs font-bold uppercase tracking-tight">{label}</p>
      <p className="text-2xl font-black text-slate-800 mt-0.5">{value}</p>
      {sub && <p className="text-xs text-slate-400 mt-1">{sub}</p>}
    </div>
  );
}

function SyncSimulator() {
  const [syncing, setSyncing] = useState(false);
  const [synced, setSynced] = useState(84);

  const handleSync = () => {
    setSyncing(true);
    setTimeout(() => {
      setSynced(s => Math.min(s + Math.floor(Math.random() * 5) + 1, 100));
      setSyncing(false);
    }, 2000);
  };

  return (
    <div className="bg-slate-900 text-white rounded-2xl p-6 flex flex-col sm:flex-row justify-between items-center gap-6">
      <div>
        <h2 className="text-2xl font-bold">District Monitoring Portal</h2>
        <p className="opacity-60 text-sm mt-1">Gaya District · Bihar State Recovery Program</p>
      </div>
      <div className="flex items-center gap-8">
        <div className="text-center">
          <p className="text-4xl font-black text-orange-400">{synced}%</p>
          <p className="text-[10px] uppercase tracking-widest opacity-50 mt-1">Schools Synced</p>
        </div>
        <div className="text-center">
          <p className="text-4xl font-black text-green-400">+12%</p>
          <p className="text-[10px] uppercase tracking-widest opacity-50 mt-1">Competency Gain</p>
        </div>
        <button
          onClick={handleSync}
          disabled={syncing}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-sm transition-all ${
            syncing ? 'bg-slate-700 text-slate-400' : 'bg-indigo-600 hover:bg-indigo-500 text-white'
          }`}
        >
          <RefreshCw size={16} className={syncing ? 'animate-spin' : ''} />
          {syncing ? 'Syncing...' : 'Sync Now'}
        </button>
      </div>
    </div>
  );
}

function ImpactChart() {
  const max = Math.max(...monthlyData);
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold text-slate-800 flex items-center gap-2">
          <BarChart3 size={18} className="text-indigo-500" />
          Impact Evaluation (ASER 2022 vs Now)
        </h3>
        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded font-bold">+52pp Recovery</span>
      </div>
      <div className="h-48 flex items-end gap-1.5">
        {monthlyData.map((h, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-1 group cursor-pointer">
            <div
              className="w-full bg-indigo-100 group-hover:bg-indigo-500 rounded-t transition-colors relative"
              style={{ height: `${(h / max) * 100}%` }}
            >
              <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[10px] font-bold text-indigo-600 opacity-0 group-hover:opacity-100 whitespace-nowrap">
                {h}%
              </span>
            </div>
            <span className="text-[9px] text-slate-400 font-bold">{months[i]}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 flex justify-center gap-6">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
          <div className="w-3 h-3 bg-indigo-100 rounded" /> ASER Baseline (32%)
        </div>
        <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
          <div className="w-3 h-3 bg-indigo-500 rounded" /> TaRL Recovery
        </div>
      </div>
    </div>
  );
}

export default function OfficialDashboard() {
  const { user } = useAuth();
  const [deployed, setDeployed] = useState([]);

  const handleDeploy = (blockName) => {
    setDeployed(d => d.includes(blockName) ? d : [...d, blockName]);
  };

  return (
    <div className="max-w-7xl mx-auto p-4 pb-16 space-y-6">
      <SyncSimulator />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Total Students" value="42,102" icon={<Users size={18} />} color="blue" sub="Across 64 schools" />
        <StatCard label="Literacy Floor" value="18%" icon={<TrendingUp size={18} />} color="emerald" sub="Down from 31% (2022)" />
        <StatCard label="Pending Tests" value="1,204" icon={<ClipboardCheck size={18} />} color="orange" sub="Due this week" />
        <StatCard label="Volunteers Deployed" value="312" icon={<Award size={18} />} color="indigo" sub="Active remedial staff" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Hotspot Map */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
          <div className="flex justify-between items-center mb-5">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <Map size={18} className="text-red-500" />
              Resource Deployment Hotspots
            </h3>
            <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded font-bold">
              {blocks.filter(b => b.perf < 60).length} Blocks Need Action
            </span>
          </div>

          <div className="space-y-3">
            {blocks.map(block => (
              <div key={block.name} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                <div className="min-w-0">
                  <p className="font-bold text-slate-800 text-sm">{block.name}</p>
                  <p className={`text-xs font-medium ${block.perf < 50 ? 'text-red-500' : block.perf < 70 ? 'text-orange-500' : 'text-green-600'}`}>
                    {block.alert}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-0.5">{block.schools} schools · {block.students.toLocaleString()} students</p>
                </div>
                <div className="flex items-center gap-3 ml-4 shrink-0">
                  <div className="w-20 bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${block.perf < 50 ? 'bg-red-500' : block.perf < 70 ? 'bg-orange-400' : 'bg-green-500'}`}
                      style={{ width: `${block.perf}%` }}
                    />
                  </div>
                  <span className="text-sm font-bold text-slate-600 w-8">{block.perf}%</span>
                  {block.perf < 70 && (
                    <button
                      onClick={() => handleDeploy(block.name)}
                      className={`text-xs px-2 py-1 rounded-lg font-bold transition-all ${
                        deployed.includes(block.name)
                          ? 'bg-green-100 text-green-700'
                          : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'
                      }`}
                    >
                      {deployed.includes(block.name) ? 'Deployed ✓' : 'Deploy TLM'}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <ImpactChart />
      </div>

      {/* ASER Comparison */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
          <TrendingUp size={18} className="text-emerald-500" />
          ASER Baseline vs Current — Grade V Reading Levels
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-slate-500 uppercase font-bold tracking-wider border-b border-slate-100">
                <th className="text-left py-3 pr-6">Block</th>
                <th className="text-left py-3 pr-6">ASER 2018</th>
                <th className="text-left py-3 pr-6">ASER 2022</th>
                <th className="text-left py-3 pr-6">Current</th>
                <th className="text-left py-3">Recovery</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {[
                { block: 'Bodhi Gaya', y18: '61%', y22: '38%', now: '42%', rec: '+4pp' },
                { block: 'Sherghati', y18: '72%', y22: '45%', now: '58%', rec: '+13pp' },
                { block: 'Dobhi', y18: '78%', y22: '62%', now: '81%', rec: '+19pp' },
                { block: 'Imamganj', y18: '55%', y22: '28%', now: '35%', rec: '+7pp' },
              ].map(row => (
                <tr key={row.block} className="hover:bg-slate-50">
                  <td className="py-3 pr-6 font-semibold text-slate-800">{row.block}</td>
                  <td className="py-3 pr-6 text-slate-500">{row.y18}</td>
                  <td className="py-3 pr-6 text-red-500 font-medium">{row.y22}</td>
                  <td className="py-3 pr-6 text-indigo-600 font-bold">{row.now}</td>
                  <td className="py-3">
                    <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded text-xs font-bold">{row.rec}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
