import React, { useState, useEffect } from 'react';
import Icon from '../../components/ui/Icon';

interface SetupPerusahaanProps {
  onBack?: () => void;
}

const SetupPerusahaan: React.FC<SetupPerusahaanProps> = ({ onBack }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [formData, setFormData] = useState({
    Nama_Perusahaan: '',
    NPWP: '',
    Alamat_Lengkap: '',
    Email_Kontak: '',
    Nomor_Telepon: '',
    Logo_Url: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setIsLoading(true);
    // @ts-ignore
    window.runGAS('getCompanyProfile').then((res: any) => {
      if (res && res.Nama_Perusahaan !== undefined) {
        setFormData(res);
      }
      setIsLoading(false);
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // @ts-ignore
    window.runGAS('saveCompanyProfile', formData).then((res: any) => {
      if (res.success) {
        alert('Identitas Perusahaan Berhasil Disimpan');
        if (onBack) onBack();
      } else {
        alert('Gagal: ' + res.message);
      }
    });
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center p-20 space-y-4">
        <div className="w-10 h-10 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin"></div>
        <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest text-center">Sinkronisasi Identitas...</p>
      </div>
    );
  }

  return (
    <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl shadow-xl max-w-4xl mx-auto relative overflow-hidden animate-in fade-in duration-500">
      <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-emerald-600 to-green-500"></div>
      
      <div className="flex items-center justify-between mb-4 border-b pb-3 border-zinc-800">
        <div className="flex items-center space-x-4">
          <button 
            onClick={onBack}
            className="p-2 rounded-xl bg-zinc-950 text-zinc-500 hover:text-emerald-400 transition-all group"
            title="Kembali ke Dashboard"
          >
            <Icon name="ChevronLeft" className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          </button>
          <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
            <Icon name="Building" className="w-8 h-8 text-emerald-400" />
          </div>
          <h2 className="text-2xl font-black text-white uppercase tracking-tighter leading-none">Konsol <span className="text-emerald-500">Identitas</span></h2>
        </div>
        <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">MASTER DATA v1.0</div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500">Nama Perusahaan</label>
            <input 
              type="text" required
              value={formData.Nama_Perusahaan}
              onChange={(e) => setFormData({...formData, Nama_Perusahaan: e.target.value})}
              className="block w-full rounded-xl border-zinc-800 bg-zinc-950 text-zinc-100 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm p-3 transition-all" 
              placeholder="Contoh: Happy Sound Jakarta" 
            />
          </div>
          <div className="space-y-1">
            <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500">NPWP</label>
            <input 
              type="text"
              value={formData.NPWP}
              onChange={(e) => setFormData({...formData, NPWP: e.target.value})}
              className="block w-full rounded-xl border-zinc-800 bg-zinc-950 text-zinc-100 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm p-3 transition-all" 
              placeholder="00.000.000.0-000.000" 
            />
          </div>
          <div className="md:col-span-2 space-y-1">
            <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500">Alamat Lengkap</label>
            <textarea 
              rows={3}
              value={formData.Alamat_Lengkap}
              onChange={(e) => setFormData({...formData, Alamat_Lengkap: e.target.value})}
              className="block w-full rounded-xl border-zinc-800 bg-zinc-950 text-zinc-100 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm p-3 transition-all" 
              placeholder="Alamat kantor pusat..."
            ></textarea>
          </div>
          <div className="space-y-1">
            <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500">Email Kontak</label>
            <input 
              type="email"
              value={formData.Email_Kontak}
              onChange={(e) => setFormData({...formData, Email_Kontak: e.target.value})}
              className="block w-full rounded-xl border-zinc-800 bg-zinc-950 text-zinc-100 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm p-3 transition-all" 
            />
          </div>
          <div className="space-y-1">
            <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500">Nomor Telepon</label>
            <input 
              type="text"
              value={formData.Nomor_Telepon}
              onChange={(e) => setFormData({...formData, Nomor_Telepon: e.target.value})}
              className="block w-full rounded-xl border-zinc-800 bg-zinc-950 text-zinc-100 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm p-3 transition-all" 
            />
          </div>
        </div>
        
        <div className="flex items-center space-x-6 bg-zinc-950/50 p-4 rounded-2xl border border-zinc-800">
          <div className="w-20 h-20 bg-zinc-900 rounded-xl flex items-center justify-center border-2 border-dashed border-zinc-800 group hover:border-emerald-500/50 transition-all cursor-pointer overflow-hidden">
             {formData.Logo_Url ? (
               <img src={formData.Logo_Url} alt="Logo Preview" className="w-full h-full object-contain" />
             ) : (
               <Icon name="Upload" className="w-8 h-8 text-zinc-600 group-hover:text-emerald-400 transition-colors" />
             )}
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-bold text-zinc-200 mb-0.5">Logo Perusahaan (URL)</h4>
            <input 
              type="text"
              value={formData.Logo_Url}
              onChange={(e) => setFormData({...formData, Logo_Url: e.target.value})}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2 text-xs text-zinc-400 focus:border-emerald-500 outline-none"
              placeholder="Masukkan URL Logo (Gdrive/Imgur)..."
            />
            <p className="text-[10px] text-zinc-600 mt-2 uppercase tracking-widest italic">Aset ini akan tampil pada Kop Surat Penawaran</p>
          </div>
        </div>

        <div className="pt-2 flex justify-end space-x-4">
          <button 
            type="button" 
            onClick={onBack}
            className="px-6 py-3 text-xs font-bold uppercase tracking-widest text-zinc-500 hover:text-zinc-200 transition-colors"
          >
            Batal
          </button>
          <button type="submit" className="px-8 py-3 bg-gradient-to-r from-emerald-600 to-green-500 text-white rounded-xl font-black uppercase tracking-tighter shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)] transition-all transform hover:-translate-y-0.5">
            Simpan Perubahan
          </button>
        </div>
      </form>
    </div>
  );
};

export default SetupPerusahaan;
