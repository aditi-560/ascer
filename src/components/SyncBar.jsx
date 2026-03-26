import { Smartphone, WifiOff } from 'lucide-react';

export default function SyncBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 py-2 px-4 flex justify-center items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-slate-400 z-40">
      <span className="flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-indigo-500 inline-block" />
        v1.0.4-beta
      </span>
      <span className="border-l border-slate-200 pl-4 flex items-center gap-1.5">
        <Smartphone size={10} />
        Shared Access Enabled
      </span>
      <span className="border-l border-slate-200 pl-4 flex items-center gap-1.5">
        <WifiOff size={10} />
        Sync Pending
      </span>
    </div>
  );
}
