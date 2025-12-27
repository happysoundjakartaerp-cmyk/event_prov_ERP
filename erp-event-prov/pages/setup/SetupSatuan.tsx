import React, { useState, useEffect } from 'react';
import Icon from '../../components/ui/Icon';

interface UOM {
  Kode_Satuan: string;
  Nama_Satuan: string;
  Keterangan: string;
}

const SetupSatuan: React.FC = () => {
  const [showForm, setShowForm] = useState(false);
  const [satuans, setSatuans] = useState<UOM[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const [formData, setFormData] = useState({
    Kode_Satuan: '',
    Nama_Satuan: '',
    Keterangan: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setIsLoading(true);
    // @ts-ignore
    window.runGAS('getAllUOM').then((res: UOM[]) => {
      setSatuans(res || []);
      setIsLoading(false);
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    // @ts-ignore
    window.runGAS('saveUOM', formData).then((res: any) => {
      alert('Satuan Berhasil Disimpan');
      setShowForm(false);
      loadData();
      setFormData({ Kode_Satuan: '', Nama_Satuan: '', Keterangan: '' });
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center border-b border-zinc-800 pb-6">
        <div>
          <h2 className="text-3xl font-black text-white uppercase tracking-tighter">SATUAN <span className="text-emerald-500">UKURAN</span></h2>
          <p className="text-xs font-mono text-zinc-500 mt-1 uppercase tracking-widest">Konfigurasi Master UOM ({satuans.length} Records)</p>
        </div>
        {!showForm && (
          <button onClick={() => setShowForm(true)} className="flex items-center px-6 py-3 bg-gradient-to-r from-emerald-600 to-green-500 text-white rounded-xl font-bold uppercase tracking-widest text-xs shadow-lg shadow-emerald-900/20 hover:scale-105 transition-all">
            <Icon name="PlusCircle" className="w-5 h-5 mr-2" />
            Tambah Satuan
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
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Kode Satuan</label>
              <input 
                type="text" required value={formData.Kode_Satuan}
                onChange={(e) => setFormData({...formData, Kode_Satuan: e.target.value})}
                placeholder="Contoh: PCS, JAM, HARI"
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm focus:border-emerald-500 outline-none text-white font-bold" 
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Nama Satuan</label>
              <input 
                type="text" required value={formData.Nama_Satuan}
                onChange={(e) => setFormData({...formData, Nama_Satuan: e.target.value})}
                placeholder="Deskripsi satuan"
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm focus:border-emerald-500 outline-none text-white font-bold" 
              />
            </div>
            <div className="col-span-1 md:col-span-2 space-y-1">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Keterangan</label>
              <textarea 
                rows={2} value={formData.Keterangan}
                onChange={(e) => setFormData({...formData, Keterangan: e.target.value})}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm focus:border-emerald-500 outline-none text-white font-medium"
              ></textarea>
            </div>
            <div className="col-span-1 md:col-span-2 flex justify-end pt-4 border-t border-zinc-800">
               <button type="submit" className="px-12 py-3 bg-emerald-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-emerald-500 transition-all">
                  Simpan Satuan
               </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl shadow-xl overflow-hidden min-h-[400px]">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center p-20 space-y-4">
            <div className="w-10 h-10 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin"></div>
            <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Sinkronisasi Master Satuan...</p>
          </div>
        ) : (
          <table className="min-w-full divide-y divide-zinc-800">
            <thead className="bg-zinc-950">
              <tr>
                <th className="px-6 py-4 text-left text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Kode Satuan</th>
                <th className="px-6 py-4 text-left text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Nama Satuan</th>
                <th className="px-6 py-4 text-left text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Keterangan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {satuans.length > 0 ? satuans.map((satuan, idx) => (
                <tr key={idx} className="hover:bg-zinc-800/30 transition-colors group">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-mono font-bold text-emerald-400">{satuan.Kode_Satuan}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-200 font-black">{satuan.Nama_Satuan}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-xs text-zinc-500 font-mono italic">{satuan.Keterangan}</td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={3} className="p-20 text-center text-zinc-600 text-[10px] font-mono uppercase tracking-widest">Belum Ada Satuan Terdefinisi</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default SetupSatuan;