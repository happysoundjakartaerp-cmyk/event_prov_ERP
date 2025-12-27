import React, { useState, useEffect } from 'react';
import Icon from '../../components/ui/Icon';

interface Customer {
  ID_Pelanggan: string;
  Nama_Organisasi: string;
  Tipe: string;
  PIC: string;
  Telepon: string;
  Alamat: string;
}

const SetupPelanggan: React.FC = () => {
  const [showForm, setShowForm] = useState(false);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // State tersinkronisasi kunci database
  const [formData, setFormData] = useState({ 
    Nama_Organisasi: '', 
    Tipe: 'Korporasi', 
    PIC: '', 
    Telepon: '', 
    Alamat: '' 
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setIsLoading(true);
    // @ts-ignore
    window.runGAS('getAllCustomers').then((res: Customer[]) => {
      setCustomers(res || []);
      setIsLoading(false);
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    // @ts-ignore
    window.runGAS('saveCustomer', formData).then((res: any) => {
      if (res.success) {
        alert('Pelanggan Berhasil Didaftarkan: ' + res.id);
        setShowForm(false);
        loadData();
        setFormData({ Nama_Organisasi: '', Tipe: 'Korporasi', PIC: '', Telepon: '', Alamat: '' });
      }
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-end border-b border-zinc-800 pb-4">
        <div>
          <h2 className="text-3xl font-black text-white uppercase tracking-tighter">DATABASE <span className="text-emerald-500">PELANGGAN</span></h2>
          <p className="text-xs font-mono text-zinc-500 mt-1 uppercase tracking-widest">Katalog Klien & Partner ({customers.length} Records)</p>
        </div>
        {!showForm && (
          <button onClick={() => setShowForm(true)} className="px-6 py-2 bg-emerald-600 text-white rounded-xl font-black uppercase tracking-widest text-[10px] shadow-lg shadow-emerald-900/20 hover:scale-105 transition-all">
            + Registrasi Pelanggan
          </button>
        )}
      </div>

      {showForm ? (
        <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl shadow-2xl relative animate-in slide-in-from-right-10">
          <div className="absolute top-0 right-0 p-8 opacity-5">
             <Icon name="Users" className="w-32 h-32 text-emerald-500" />
          </div>
          <button onClick={() => setShowForm(false)} className="mb-6 flex items-center text-[10px] font-black uppercase tracking-widest text-zinc-500 hover:text-emerald-400 transition-colors">
             <Icon name="ChevronLeft" className="w-4 h-4 mr-1" /> Kembali ke Tabel
          </button>
          
          <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Nama Organisasi</label>
              <input 
                type="text" required value={formData.Nama_Organisasi}
                onChange={(e) => setFormData({...formData, Nama_Organisasi: e.target.value})}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm focus:border-emerald-500 outline-none text-white font-bold" 
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Tipe Entitas</label>
              <select 
                value={formData.Tipe}
                onChange={(e) => setFormData({...formData, Tipe: e.target.value})}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm focus:border-emerald-500 outline-none text-white font-bold"
              >
                <option>Korporasi</option>
                <option>Agency</option>
                <option>Instansi</option>
                <option>Venue/Mall</option>
                <option>Individu</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">PIC Utama</label>
              <input 
                type="text" required value={formData.PIC}
                onChange={(e) => setFormData({...formData, PIC: e.target.value})}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm focus:border-emerald-500 outline-none text-white font-bold" 
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Nomor Telepon</label>
              <input 
                type="text" required value={formData.Telepon}
                onChange={(e) => setFormData({...formData, Telepon: e.target.value})}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm focus:border-emerald-500 outline-none text-white font-bold" 
              />
            </div>
            <div className="col-span-1 md:col-span-2 space-y-1">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Alamat Penagihan</label>
              <textarea 
                rows={3} value={formData.Alamat}
                onChange={(e) => setFormData({...formData, Alamat: e.target.value})}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm focus:border-emerald-500 outline-none text-white font-medium"
              ></textarea>
            </div>
            <div className="col-span-1 md:col-span-2 flex justify-end pt-4 border-t border-zinc-800 mt-2">
               <button type="submit" className="px-12 py-3 bg-emerald-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-emerald-500 transition-all shadow-lg shadow-emerald-900/20">
                  Daftarkan Pelanggan
               </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl shadow-xl overflow-hidden min-h-[400px]">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center p-20 space-y-4">
              <div className="w-10 h-10 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin"></div>
              <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Memuat Direktori Klien...</p>
            </div>
          ) : (
            <table className="min-w-full divide-y divide-zinc-800 text-sm">
              <thead className="bg-zinc-950">
                <tr className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">
                  <th className="px-6 py-4 text-left">ID</th>
                  <th className="px-6 py-4 text-left">Organisasi</th>
                  <th className="px-6 py-4 text-left">Tipe</th>
                  <th className="px-6 py-4 text-left">PIC & Kontak</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {customers.length > 0 ? customers.map((cust) => (
                  <tr key={cust.ID_Pelanggan} className="hover:bg-zinc-800/30 transition-colors group">
                    <td className="px-6 py-4 font-mono text-emerald-400 font-bold">{cust.ID_Pelanggan}</td>
                    <td className="px-6 py-4 font-bold text-zinc-200">
                      <div>{cust.Nama_Organisasi}</div>
                      <div className="text-[9px] text-zinc-600 font-mono mt-0.5">{cust.Alamat}</div>
                    </td>
                    <td className="px-6 py-4"><span className="px-2 py-0.5 border border-zinc-800 rounded text-[9px] uppercase font-black text-zinc-500 group-hover:text-emerald-500 group-hover:border-emerald-500/20 transition-colors">{cust.Tipe}</span></td>
                    <td className="px-6 py-4 text-zinc-400">
                      <div className="font-bold">{cust.PIC}</div>
                      <div className="text-[10px] font-mono text-zinc-600">{cust.Telepon}</div>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={4} className="p-20 text-center text-zinc-600 text-[10px] font-mono uppercase tracking-widest">Tidak Ada Data Pelanggan</td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
          <div className="p-4 bg-zinc-950/20 text-center">
             <span className="text-[8px] font-mono text-zinc-700 uppercase tracking-[0.5em]">End of Client Directory Records</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default SetupPelanggan;