import React, { useState, useEffect } from 'react';
import Icon from '../../components/ui/Icon';
import CurrencyInput from '../../components/ui/CurrencyInput';

interface Account {
  No_Akun: string;
  Nama_Akun: string;
  Kategori: string;
  Saldo_Awal: number;
}

const SetupAkun: React.FC = () => {
  const [showForm, setShowForm] = useState(false);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const [formData, setFormData] = useState({
    No_Akun: '',
    Nama_Akun: '',
    Kategori: 'Aset',
    Saldo_Awal: 0
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setIsLoading(true);
    // @ts-ignore
    window.runGAS('getAllAccounts').then((res: Account[]) => {
      setAccounts(res || []);
      setIsLoading(false);
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    // @ts-ignore
    window.runGAS('saveAccount', formData).then((res: any) => {
      alert('Data Akun Berhasil Disimpan');
      setShowForm(false);
      loadData();
      setFormData({ No_Akun: '', Nama_Akun: '', Kategori: 'Aset', Saldo_Awal: 0 });
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center border-b border-zinc-800 pb-6">
        <div>
          <h2 className="text-3xl font-black text-white uppercase tracking-tighter">DAFTAR <span className="text-emerald-500">AKUN</span></h2>
          <p className="text-xs font-mono text-zinc-500 mt-1 uppercase tracking-widest">Struktur Keuangan (COA)</p>
        </div>
        {!showForm && (
          <button onClick={() => setShowForm(true)} className="flex items-center px-6 py-3 bg-gradient-to-r from-emerald-600 to-green-500 text-white rounded-xl font-bold uppercase tracking-widest text-xs shadow-lg hover:scale-105 transition-all">
            <Icon name="PlusCircle" className="w-5 h-5 mr-2" /> Tambah Akun
          </button>
        )}
      </div>

      {showForm && (
        <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl shadow-2xl relative animate-in slide-in-from-top-4">
          <button onClick={() => setShowForm(false)} className="mb-6 flex items-center text-[10px] font-black uppercase tracking-widest text-zinc-500 hover:text-emerald-400">
             <Icon name="ChevronLeft" className="w-4 h-4 mr-1" /> Kembali ke Tabel
          </button>
          <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">No. Akun</label>
              <input 
                type="text" required value={formData.No_Akun}
                onChange={(e) => setFormData({...formData, No_Akun: e.target.value})}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm focus:border-emerald-500 outline-none text-white font-bold" 
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Nama Akun</label>
              <input 
                type="text" required value={formData.Nama_Akun}
                onChange={(e) => setFormData({...formData, Nama_Akun: e.target.value})}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm focus:border-emerald-500 outline-none text-white font-bold" 
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Kategori</label>
              <select 
                value={formData.Kategori}
                onChange={(e) => setFormData({...formData, Kategori: e.target.value})}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm focus:border-emerald-500 outline-none text-white font-bold"
              >
                <option>Aset</option>
                <option>Kewajiban</option>
                <option>Modal</option>
                <option>Pendapatan</option>
                <option>Beban</option>
              </select>
            </div>
            <div className="space-y-1">
               <CurrencyInput 
                 id="init-balance"
                 label="Saldo Awal (Rp.)"
                 value={formData.Saldo_Awal}
                 onValueChange={(v) => setFormData({...formData, Saldo_Awal: v})}
               />
            </div>
            <div className="col-span-1 md:col-span-2 flex justify-end pt-4 border-t border-zinc-800">
               <button type="submit" className="px-12 py-3 bg-emerald-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-emerald-500 transition-all">
                  Simpan Akun
               </button>
            </div>
          </form>
        </div>
      )}
      
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl shadow-xl overflow-hidden min-h-[400px]">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center p-20 space-y-4">
            <div className="w-10 h-10 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin"></div>
            <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Mengatur Buku Besar...</p>
          </div>
        ) : (
          <table className="min-w-full divide-y divide-zinc-800">
            <thead className="bg-zinc-950">
              <tr>
                <th className="px-6 py-4 text-left text-[10px] font-bold text-zinc-500 uppercase tracking-widest">No. Akun</th>
                <th className="px-6 py-4 text-left text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Nama Akun</th>
                <th className="px-6 py-4 text-left text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Kategori</th>
                <th className="px-6 py-4 text-right text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Saldo Awal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {accounts.length > 0 ? accounts.map((acc) => (
                <tr key={acc.No_Akun} className="hover:bg-zinc-800/30 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-mono font-bold text-emerald-400">{acc.No_Akun}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-200">{acc.Nama_Akun}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-[10px] text-zinc-500 font-bold uppercase">{acc.Kategori}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-black text-white">Rp {Number(acc.Saldo_Awal || 0).toLocaleString('id-ID')}</td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={4} className="p-20 text-center text-zinc-600 text-[10px] font-mono uppercase tracking-widest">Belum Ada Akun Terdaftar</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default SetupAkun;