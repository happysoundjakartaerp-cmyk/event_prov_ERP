
import React, { useState } from 'react';
import Icon from '../components/ui/Icon';

interface ExecutionProgress { id: string; eventId: string; staffName: string; progressPercent: number; location: string; timestamp: string; status: 'Lancar' | 'Ada Kendala' | 'Selesai'; }

const dummyProgress: ExecutionProgress[] = Array.from({ length: 20 }, (_, i) => ({
  id: `PRG/${String(i + 1).padStart(3, '0')}`,
  eventId: `QUO/2024/07/${String((i % 10) + 1).padStart(3, '0')}`,
  staffName: ['Andi Wijaya', 'Charlie Darmawan', 'Budi Santoso', 'Siti Aminah', 'Rudi Tabuti'][i % 5],
  progressPercent: (i * 5) % 101,
  location: `${(-6.2088 + (i * 0.001)).toFixed(4)}, ${(106.8456 + (i * 0.001)).toFixed(4)}`,
  timestamp: `2024-07-25 ${String(8 + (i % 8)).padStart(2, '0')}:00`,
  status: i % 4 === 0 ? 'Selesai' : i % 4 === 2 ? 'Ada Kendala' : 'Lancar'
}));

const ProgressPelaksanaan: React.FC = () => {
  const [showForm, setShowForm] = useState(false);
  return (
    <div className="space-y-4 animate-in fade-in duration-500">
      <div className="flex items-end justify-between border-b border-zinc-800 pb-2">
        <div>
          <h1 className="text-2xl font-black uppercase text-white tracking-widest leading-none">
            PROGRESS <span className="text-emerald-500">PELAKSANAAN</span>
          </h1>
          <p className="text-[10px] font-mono text-zinc-500 mt-1 uppercase tracking-widest">Laporan Operatif (20 Entries)</p>
        </div>
        {!showForm && (
          <button onClick={() => setShowForm(true)} className="flex items-center px-6 py-2 bg-gradient-to-r from-emerald-600 to-green-500 text-white rounded-xl font-black uppercase tracking-widest text-[10px] shadow-lg hover:scale-105 transition-all">
            <Icon name="PlusCircle" className="w-4 h-4 mr-2" /> Input Progress
          </button>
        )}
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl shadow-xl overflow-hidden">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="min-w-full divide-y divide-zinc-800">
            <thead className="bg-zinc-950">
              <tr className="text-zinc-500 text-[9px] font-black uppercase tracking-[0.2em]">
                <th className="px-6 py-4 text-left">Timestamp</th>
                <th className="px-6 py-4 text-left">Petugas</th>
                <th className="px-6 py-4 text-left">Progress</th>
                <th className="px-6 py-4 text-left">Status</th>
                <th className="px-6 py-4 text-left">Lokasi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {dummyProgress.map((p) => (
                <tr key={p.id} className="hover:bg-zinc-800/30 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-[10px] font-mono text-zinc-500">{p.timestamp}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-xs text-zinc-300 font-bold">{p.staffName}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      <div className="w-16 h-1 bg-zinc-800 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500" style={{ width: `${p.progressPercent}%` }}></div>
                      </div>
                      <span className="text-[10px] font-mono text-zinc-400">{p.progressPercent}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase border ${p.status === 'Lancar' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : p.status === 'Selesai' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' : 'bg-amber-500/10 text-amber-400'}`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-[10px] font-mono text-zinc-500">{p.location}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProgressPelaksanaan;
