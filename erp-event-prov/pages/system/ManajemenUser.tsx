
import React from 'react';
import Icon from '../../components/ui/Icon';

const ManajemenUser: React.FC = () => {
  const dummyUsers = [
    { name: 'Admin Utama', email: 'admin@example.com', role: 'Administrator' },
    { name: 'Budi Staf', email: 'budi@example.com', role: 'Staf Penjualan' },
    { name: 'Citra Keuangan', email: 'citra@example.com', role: 'Staf Keuangan' },
  ];

  return (
    <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl shadow-xl animate-in fade-in duration-500">
      <div className="flex justify-between items-center mb-8 border-b border-zinc-800 pb-6">
        <div>
          <h2 className="text-2xl font-black text-white uppercase tracking-tighter">OPERATIF <span className="text-emerald-500">SISTEM</span></h2>
          <p className="text-xs font-mono text-zinc-500 mt-1 uppercase tracking-widest">Daftar kontrol akses</p>
        </div>
        <button className="flex items-center px-6 py-3 bg-gradient-to-r from-emerald-600 to-green-500 text-white rounded-xl font-bold uppercase tracking-widest text-[10px] shadow-lg transition-all hover:scale-105">
          <Icon name="PlusCircle" className="w-4 h-4 mr-2" />
          BUAT OPERATIF
        </button>
      </div>
      <div className="overflow-hidden rounded-xl border border-zinc-800">
        <table className="min-w-full divide-y divide-zinc-800 bg-zinc-950/30">
          <thead className="bg-zinc-950">
            <tr>
              <th className="px-6 py-4 text-left text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Pengenal</th>
              <th className="px-6 py-4 text-left text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Email Gateway</th>
              <th className="px-6 py-4 text-left text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Izin Keamanan</th>
              <th className="px-6 py-4 text-right text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Konfig</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            {dummyUsers.map((user) => (
              <tr key={user.email} className="hover:bg-zinc-800/30 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-zinc-200">{user.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-zinc-400">{user.email}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                   <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-zinc-800 text-emerald-400 border border-emerald-500/20 uppercase tracking-widest">
                      {user.role}
                   </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button className="text-zinc-500 hover:text-emerald-400 transition-colors">
                      <Icon name="Edit" className="w-5 h-5" />
                    </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManajemenUser;
