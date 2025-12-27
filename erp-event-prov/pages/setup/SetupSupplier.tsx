import React, { useState, useEffect } from 'react';
import Icon from '../../components/ui/Icon';

interface Supplier {
  ID_Supplier: string;
  Nama_Penyedia: string;
  Kategori: string;
  PIC: string;
  Telepon: string;
}

const SetupSupplier: React.FC = () => {
  const [showForm, setShowForm] = useState(false);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const [formData, setFormData] = useState({
    Nama_Penyedia: '',
    Kategori: 'Alat Musik',
    PIC: '',
    Telepon: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setIsLoading(true);
    // @ts-ignore
    window.runGAS('getAllSuppliers').then((res: Supplier[]) => {
      setSuppliers(res || []);
      setIsLoading(false);
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    // @ts-ignore
    window.runGAS('saveSupplier', formData).then((res: any) => {
      if (res.success) {
        alert('Vendor Berhasil Didaftarkan: ' + res.id);
        setShowForm(false);
        loadData();
        setFormData({ Nama_Penyedia: '', Kategori: 'Alat Musik', PIC: '', Telepon: '' });
      }
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center border-b border-zinc-800 pb-6">
        <div>
          <h2 className="text-3xl font-black text-white uppercase tracking-tighter">RANTAI <span className="text-emerald-500">PASOKAN</span></h2>
          <p className="text-xs font-mono text-zinc-500 mt-1 uppercase tracking-widest">Manajemen Vendor & Logistik ({suppliers.length} Records)</p>
        </div>
        {!showForm && (
          <button 
            onClick={() => setShowForm(true)}
            className="flex items-center px-6 py-3 bg-gradient-to-r from-emerald-600 to-green-500 text-white rounded-xl font-bold uppercase tracking-widest text-xs shadow-lg transition-all hover:scale-105 shadow-emerald-900/20"
          >
            <Icon name="PlusCircle" className="w-5 h-5 mr-2" />
            Tambah Vendor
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
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Nama Penyedia</label>
              <input 
                type="text" required value={formData.Nama_Penyedia}
                onChange={(e) => setFormData({...formData, Nama_Penyedia: e.target.value})}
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
                <option>Alat Musik</option>
                <option>Sound System</option>
                <option>LED & Visual</option>
                <option>Lighting</option>
                <option>Rigging</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">PIC Vendor</label>
              <input 
                type="text" required value={formData.PIC}
                onChange={(e) => setFormData({...formData, PIC: e.target.value})}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm focus:border-emerald-500 outline-none text-white font-bold" 
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">No. Telepon</label>
              <input 
                type="text" required value={formData.Telepon}
                onChange={(e) => setFormData({...formData, Telepon: e.target.value})}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm focus:border-emerald-500 outline-none text-white font-bold" 
              />
            </div>
            <div className="col-span-1 md:col-span-2 flex justify-end pt-4 border-t border-zinc-800">
               <button type="submit" className="px-12 py-3 bg-emerald-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-emerald-500 transition-all">
                  Simpan Vendor
               </button>
            </div>
          </form>
        </div>
      )}
      
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl shadow-xl overflow-hidden min-h-[400px]">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center p-20 space-y-4">
            <div className="w-10 h-10 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin"></div>
            <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Membangun Rantai Pasokan...</p>
          </div>
        ) : (
          <table className="min-w-full divide-y divide-zinc-800">
            <thead className="bg-zinc-950">
              <tr>
                <th className="px-6 py-4 text-left text-[10px] font-bold text-zinc-500 uppercase tracking-widest">ID Pemasok</th>
                <th className="px-6 py-4 text-left text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Nama Penyedia</th>
                <th className="px-6 py-4 text-left text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Kategori</th>
                <th className="px-6 py-4 text-left text-[10px] font-bold text-zinc-500 uppercase tracking-widest">PIC & Telepon</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {suppliers.length > 0 ? suppliers.map((sup) => (
                <tr key={sup.ID_Supplier} className="hover:bg-zinc-800/30 transition-colors group">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-mono font-bold text-emerald-400">{sup.ID_Supplier}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-200 font-bold">{sup.Nama_Penyedia}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-xs text-zinc-500 font-bold uppercase">
                    <span className="px-2 py-0.5 bg-zinc-950 rounded border border-zinc-800 group-hover:text-emerald-400 transition-colors">{sup.Kategori}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-400">
                    <div className="font-bold">{sup.PIC}</div>
                    <div className="text-[10px] font-mono text-zinc-600">{sup.Telepon}</div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={4} className="p-20 text-center text-zinc-600 text-[10px] font-mono uppercase tracking-widest">Data Vendor Kosong</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
        <div className="p-4 bg-zinc-950/20 text-center">
            <span className="text-[8px] font-mono text-zinc-700 uppercase tracking-widest">Vendor Master Registry v3.0</span>
        </div>
      </div>
    </div>
  );
};

export default SetupSupplier;