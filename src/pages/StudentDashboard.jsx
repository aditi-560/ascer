import { useState } from 'react';
import { Mic, Star, Users, BookOpen, Trophy, ChevronRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const words = ['क - म - ल', 'स - ड - क', 'प - त - ग', 'म - छ - ली'];

function SaathiCard() {
  const [isListening, setIsListening] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [wordIdx, setWordIdx] = useState(0);
  const [stars, setStars] = useState(2);

  const handleRead = () => {
    setIsListening(true);
    setFeedback(null);
    setTimeout(() => {
      setIsListening(false);
      const correct = Math.random() > 0.4;
      if (correct) {
        setStars(s => Math.min(s + 1, 5));
        setFeedback({ type: 'success', msg: 'Shabash! Perfect pronunciation.' });
      } else {
        setFeedback({ type: 'hint', msg: "Try the 'Ka' sound again — ka-ma-la." });
      }
    }, 2500);
  };

  const nextWord = () => {
    setWordIdx(i => (i + 1) % words.length);
    setFeedback(null);
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col items-center text-center gap-4">
      <div className={`w-20 h-20 rounded-full flex items-center justify-center transition-all ${isListening ? 'bg-indigo-600 scale-110' : 'bg-indigo-100'}`}>
        <Mic size={32} className={isListening ? 'text-white animate-bounce' : 'text-indigo-600'} />
      </div>

      <div>
        <h3 className="text-lg font-bold text-slate-800">Saathi AI Assistant</h3>
        <p className="text-sm text-slate-500">Read this word aloud</p>
      </div>

      <div className="bg-slate-50 border-2 border-dashed border-indigo-200 rounded-xl w-full py-5 text-4xl font-serif text-indigo-900 tracking-widest">
        {words[wordIdx]}
      </div>

      <div className="flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} size={18} className={i < stars ? 'fill-yellow-400 text-yellow-400' : 'text-slate-200'} />
        ))}
      </div>

      <button
        onClick={handleRead}
        disabled={isListening}
        className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
          isListening ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 active:scale-95'
        }`}
      >
        {isListening ? '🎙 Listening...' : 'Tap to Read Aloud'}
      </button>

      {feedback && (
        <div className={`w-full p-4 rounded-xl flex items-start gap-3 text-left text-sm ${
          feedback.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-yellow-50 text-yellow-800'
        }`}>
          <Star size={18} className={`shrink-0 ${feedback.type === 'success' ? 'fill-green-400 text-green-400' : 'fill-yellow-400 text-yellow-400'}`} />
          <p>{feedback.msg}</p>
        </div>
      )}

      <button onClick={nextWord} className="text-xs text-indigo-500 font-semibold flex items-center gap-1 hover:underline">
        Next Word <ChevronRight size={14} />
      </button>
    </div>
  );
}

function PeerCard() {
  const [started, setStarted] = useState(false);
  const [score, setScore] = useState({ me: 0, peer: 0 });

  const handleStart = () => {
    setStarted(true);
    const interval = setInterval(() => {
      setScore(s => {
        const newMe = s.me + (Math.random() > 0.5 ? 1 : 0);
        const newPeer = s.peer + (Math.random() > 0.6 ? 1 : 0);
        if (newMe >= 5 || newPeer >= 5) clearInterval(interval);
        return { me: Math.min(newMe, 5), peer: Math.min(newPeer, 5) };
      });
    }, 1200);
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col gap-4">
      <div className="flex justify-between items-start">
        <h3 className="text-lg font-bold text-slate-800">Peer Collaboration</h3>
        <span className="bg-green-100 text-green-700 text-[10px] px-2 py-1 rounded-full font-bold uppercase tracking-wider">Little Teacher Mode</span>
      </div>

      <p className="text-sm text-slate-500">Help your friend learn word recognition with a matching game.</p>

      <div className="bg-emerald-50 rounded-xl p-4 flex items-center gap-4">
        <div className="bg-white p-2 rounded-lg shadow-sm">
          <Users className="text-emerald-600" size={20} />
        </div>
        <div>
          <p className="text-sm font-bold text-emerald-900">Session with Priya</p>
          <p className="text-xs text-emerald-700 italic">"Word Matching" game</p>
        </div>
      </div>

      {started && (
        <div className="grid grid-cols-2 gap-3">
          {[{ label: 'You', val: score.me }, { label: 'Priya', val: score.peer }].map(p => (
            <div key={p.label} className="bg-slate-50 rounded-xl p-3 text-center">
              <p className="text-xs text-slate-500 font-bold uppercase">{p.label}</p>
              <p className="text-3xl font-black text-indigo-700">{p.val}</p>
              <div className="flex justify-center gap-0.5 mt-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className={`w-4 h-1.5 rounded-full ${i < p.val ? 'bg-indigo-500' : 'bg-slate-200'}`} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <button
        onClick={handleStart}
        disabled={started}
        className={`w-full py-3 rounded-xl font-semibold transition-all ${
          started ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-emerald-600 text-white shadow-lg shadow-emerald-100 active:scale-95'
        }`}
      >
        {started ? 'Session in Progress...' : 'Start Collaboration'}
      </button>
    </div>
  );
}

function ProgressCard() {
  const levels = ['Letter', 'Word', 'Para', 'Story'];
  const current = 1; // Word level

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
      <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
        <Trophy size={18} className="text-yellow-500" /> My Learning Path
      </h3>
      <div className="flex items-center gap-2">
        {levels.map((l, i) => (
          <div key={l} className="flex-1 flex flex-col items-center gap-1">
            <div className={`w-full h-2 rounded-full ${i < current ? 'bg-indigo-600' : i === current ? 'bg-orange-400' : 'bg-slate-200'}`} />
            <span className={`text-[10px] font-bold uppercase ${i === current ? 'text-orange-500' : 'text-slate-400'}`}>{l}</span>
          </div>
        ))}
      </div>
      <p className="text-xs text-slate-500 mt-3">You are at <span className="font-bold text-orange-500">Word Level</span>. Keep going!</p>
    </div>
  );
}

export default function StudentDashboard() {
  const { user } = useAuth();
  const firstName = user?.name?.split(' ')[0] || 'Student';

  return (
    <div className="max-w-4xl mx-auto p-4 pb-16 space-y-5">
      <div className="bg-gradient-to-r from-orange-400 to-orange-500 rounded-3xl p-6 text-white shadow-lg">
        <h2 className="text-2xl font-bold">Namaste, {firstName}! 👋</h2>
        <p className="opacity-90 text-sm mt-1">Current Level: <span className="font-bold underline">Word Level</span> — ASER Competency</p>
        <div className="mt-4 bg-white/20 h-3 rounded-full overflow-hidden">
          <div className="bg-white h-full w-2/4 rounded-full" />
        </div>
        <p className="text-xs opacity-70 mt-1">50% to Para Level</p>
      </div>

      <ProgressCard />

      <div className="grid md:grid-cols-2 gap-4">
        <SaathiCard />
        <PeerCard />
      </div>
    </div>
  );
}
