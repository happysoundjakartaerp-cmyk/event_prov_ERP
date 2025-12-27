import React, { useState, useEffect } from 'react';
import Icon from '../../components/ui/Icon';
import CurrencyInput from '../../components/ui/CurrencyInput';
import SearchableSelect from '../../components/ui/SearchableSelect';

interface ProductItem {
  Kode: string;
  Nama_Produk: string;
  Grup: string;
  Deskripsi: string;
  Satuan: string;
  Harga_Dasar: number;
  Stok: string;
}

const SetupProduk: React.FC = () => {
  const [showForm, setShowForm] = useState(false);
  const [items, setItems] = useState<ProductItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Form State menggunakan kunci database
  const [formData, setFormData] = useState({
    Kode: '',
    Nama_Produk: '',
    Grup: 'Jasa Ahli',
    Satuan: 'UNIT',
    Harga_Dasar: 0,
    Stok: '0',
    Deskripsi: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setIsLoading(true);
    // @ts-ignore
    window.runGAS('getAllProducts').then((res: any[]) => {
      setItems(res || []);
      setIsLoading(false);
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    // @ts-ignore
    window.runGAS('saveProduct', formData).then((res: any) => {
      if (res) {
        alert('Data Produk Berhasil Disimpan');
        setShowForm(false);
        loadData();
        setFormData({ Kode: '', Nama_Produk: '', Grup: 'Jasa Ahli', Satuan: 'UNIT', Harga_Dasar: 0, Stok: '0', Deskripsi: '' });
      }
    });
  };

  const groupOptions = [
    { value: 'Jasa Ahli', label: 'Jasa Ahli', description: 'Tenaga ahli teknis' },
    { value: 'Penjualan', label: 'Penjualan', description: 'Barang dagangan/stok' },
    { value: 'Penyewaan', label: 'Penyewaan', description: 'Aset sewa' },
    { value: 'Paket Event', label: 'Paket Event', description: 'Gabungan jasa & barang' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center border-b border-zinc-800 pb-6">
        <div>
          <h2 className="text-3xl font-black text-white uppercase tracking-tighter">ASET & <span className="text-emerald-500">INVENTARIS</span></h2>
          <p className="text-xs font-mono text-zinc-500 mt-1 uppercase tracking-widest">Master Data Produk & Jasa</p>
        </div>
        {!showForm && (
          <button 
            onClick={() => setShowForm(true)}
            className="flex items-center px-6 py-3 bg-gradient-to-r from-emerald-600 to-green-500 text-white rounded-xl font-bold uppercase tracking-widest text-xs shadow-lg hover:scale-105 transition-all"
          >
            <Icon name="PlusCircle" className="w-5 h-5 mr-2" /> Inisialisasi Produk
          </button>
        )}
      </div>

      {showForm && (
        <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl shadow-2xl relative animate-in slide-in-from-top-4 duration-500">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-emerald-500"></div>
          <div className="flex justify-between items-center mb-10">
             <h3 className="text-sm font-black text-white uppercase tracking-widest">Input Master Data Baru</h3>
             <button onClick={() => setShowForm(false)} className="p-2 bg-zinc-950 rounded-lg text-zinc-500 hover:text-red-500 transition-colors"><Icon name="X" className="w-5 h-5" /></button>
          </div>
          
          <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="space-y-1">
                <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500">Kode Produk</label>
                <input 
                  type="text" required value={formData.Kode}
                  onChange={(e) => setFormData({...formData, Kode: e.target.value})}
                  placeholder="Contoh: B-001"
                  className="w-full rounded-xl border-zinc-800 bg-zinc-950 text-zinc-100 p-3.5 text-sm focus:border-emerald-500 outline-none transition-all font-bold"
                />
             </div>
             <div className="space-y-1">
                <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500">Nama Produk</label>
                <input 
                  type="text" required value={formData.Nama_Produk}
                  onChange={(e) => setFormData({...formData, Nama_Produk: e.target.value})}
                  placeholder="Nama barang atau paket jasa"
                  className="w-full rounded-xl border-zinc-800 bg-zinc-950 text-zinc-100 p-3.5 text-sm focus:border-emerald-500 outline-none transition-all font-bold"
                />
             </div>
             <SearchableSelect 
                label="Grup"
                options={groupOptions}
                value={formData.Grup}
                onChange={(val) => setFormData({...formData, Grup: val})}
             />
             <div className="space-y-1">
                <CurrencyInput 
                  id="master-price"
                  label="Harga Dasar (Rp.)"
                  value={formData.Harga_Dasar}
                  onValueChange={(v) => setFormData({...formData, Harga_Dasar: v})}
                />
             </div>
             <div className="md:col-span-2 space-y-1">
                <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500">Deskripsi</label>
                <textarea 
                  required value={formData.Deskripsi}
                  onChange={(e) => setFormData({...formData, Deskripsi: e.target.value})}
                  rows={3}
                  placeholder="Rincian teknis..."
                  className="w-full rounded-xl border-zinc-800 bg-zinc-950 text-zinc-100 p-3.5 text-sm focus:border-emerald-500 outline-none transition-all"
                />
             </div>
             <div className="md:col-span-2 flex justify-end pt-8 border-t border-zinc-800 mt-4">
                <button type="submit" className="px-12 py-4 bg-emerald-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-emerald-500 transition-all shadow-lg">
                   Simpan ke Database
                </button>
             </div>
          </form>
        </div>
      )}
      
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl shadow-xl overflow-hidden min-h-[400px]">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center p-20 space-y-4">
            <div className="w-10 h-10 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin"></div>
            <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Sinkronisasi Inventaris...</p>
          </div>
        ) : (
          <div className="overflow-x-auto custom-scrollbar">
            <table className="min-w-full divide-y divide-zinc-800">
              <thead className="bg-zinc-950">
                <tr className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">
                  <th className="px-6 py-5 text-left">Kode</th>
                  <th className="px-6 py-5 text-left">Nama Produk</th>
                  <th className="px-6 py-5 text-left">Grup</th>
                  <th className="px-6 py-5 text-right">Harga Dasar</th>
                  <th className="px-6 py-5 text-right">Stok</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {items.length > 0 ? items.map((item) => (
                  <tr key={item.Kode} className="hover:bg-zinc-800/30 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-mono font-bold text-emerald-400">{item.Kode}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-200 font-bold">{item.Nama_Produk}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-0.5 bg-zinc-950 border border-zinc-800 rounded text-[9px] font-black uppercase tracking-tighter text-zinc-500">
                        {item.Grup}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-black text-white">Rp {Number(item.Harga_Dasar || 0).toLocaleString('id-ID')}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-mono text-zinc-600">{item.Stok}</td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={5} className="p-20 text-center text-zinc-600 text-[10px] font-mono uppercase tracking-[0.5em]">Database Kosong</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
        <div className="p-4 bg-zinc-950/20 text-center">
            <span className="text-[8px] font-mono text-zinc-700 uppercase tracking-widest">Inventory Ledger v3.0</span>
        </div>
      </div>
    </div>
  );
};

export default SetupProduk;