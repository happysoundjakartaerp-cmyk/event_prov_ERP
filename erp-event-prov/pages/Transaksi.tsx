
import React, { useState } from 'react';
import Icon from '../components/ui/Icon';
import CurrencyInput from '../components/ui/CurrencyInput';

const Transaksi: React.FC = () => {
  const [activeQuo, setActiveQuo] = useState<any>(null);
  const [formData, setFormData] = useState({
    Tanggal_Deal: '',
    Tim_Pelaksana: '',
    Harga_Deal: 0
  });

  const dummyDeals = [
    { id: 'QUO/2024/001', customer: 'PT. Sinar Jaya', event: 'Launching Product X', total: 12500000 }
  ];

  const handleConfirmDeal = (e: React.FormEvent) => {
    e.preventDefault();
    
    const payload = {
      Ref_Penawaran: activeQuo.id,
      Tanggal_Deal: formData.Tanggal_Deal,
      Harga_Deal: formData.Harga_Deal || activeQuo.total,
      Tim_Pelaksana: formData.Tim_Pelaksana
    };

    // @ts-ignore
    window.runGAS('confirmQuotationToDeal', payload).then(res => {
      if (res.success) {
        alert('Transaksi Berhasil Didealkan: ' + res.id);
        setActiveQuo(null);
      } else {
        alert('Gagal: ' + res.message);
      }
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-end justify-between border-b border-zinc-800 pb-4">
        <div>
          <h1 className="text-3xl font-black uppercase text-white tracking-widest leading-none">Konfirmasi <span className="text-emerald-500">Deal</span></h1>
          <p className="text-[10px] font-mono text-zinc-500 mt-1 uppercase tracking-widest">Validasi Finalisasi Penawaran</p>
        </div>
      </div>

      {activeQuo ? (
        <div className="bg-zinc-900 border border-zinc-800 p-10 rounded-3xl shadow-2xl relative overflow-hidden max-w-2xl mx-auto animate-in zoom-in-95">
           <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-transparent"></div>
           <button onClick={() => setActiveQuo(null)} className="mb-6 flex items-center text-[10px] font-black uppercase text-zinc-500 hover:text-emerald-400 transition-colors">
              <Icon name="ChevronLeft" className="w-4 h-4 mr-1" /> Batal
           </button>
           
           <div className="bg-zinc-950 p-6 rounded-2xl border border-zinc-800 mb-8">
              <p className="text-[9px] font-black text-zinc-600 uppercase tracking-widest mb-1">Referensi Penawaran</p>
              <h3 className="text-xl font-black text-emerald-400">{activeQuo.id} - {activeQuo.event}</h3>
              <p className="text-sm text-zinc-500 mt-1">{activeQuo.customer}</p>
           </div>

           <form onSubmit={handleConfirmDeal} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-1">
                    <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Tanggal Pelaksanaan</label>
                    <input 
                      type="date" required 
                      value={formData.Tanggal_Deal}
                      onChange={(e) => setFormData({...formData, Tanggal_Deal: e.target.value})}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm focus:border-emerald-500 outline-none" 
                    />
                 </div>
                 <div className="space-y-1">
                    <CurrencyInput 
                      id="deal-price"
                      label="Harga Final Deal (Rp.)"
                      value={formData.Harga_Deal || activeQuo.total}
                      onValueChange={(v) => setFormData({...formData, Harga_Deal: v})}
                    />
                 </div>
              </div>
              
              <div className="space-y-1">
                 <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">PIC Pelaksana (Internal)</label>
                 <input 
                  type="text" required
                  value={formData.Tim_Pelaksana}
                  onChange={(e) => setFormData({...formData, Tim_Pelaksana: e.target.value})}
                  placeholder="Contoh: Tim Audio 1 (PIC: Andi)" 
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm focus:border-emerald-500 outline-none" 
                 />
              </div>

              <div className="pt-6 border-t border-zinc-800">
                 <button type="submit" className="w-full py-4 bg-emerald-600 text-white text-[10px] font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-emerald-900/20 hover:bg-emerald-500 transition-all">
                    Finalisasi Menjadi Proyek Aktif
                 </button>
              </div>
           </form>
        </div>
      ) : (
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl shadow-xl overflow-hidden">
           <table className="min-w-full divide-y divide-zinc-800 text-sm">
             <thead className="bg-zinc-950">
               <tr className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">
                 <th className="px-6 py-4 text-left">Ref Penawaran</th>
                 <th className="px-6 py-4 text-left">Customer</th>
                 <th className="px-6 py-4 text-left">Proyek</th>
                 <th className="px-6 py-4 text-right">Total</th>
                 <th className="px-6 py-4 text-right">Aksi</th>
               </tr>
             </thead>
             <tbody className="divide-y divide-zinc-800">
               {dummyDeals.map(deal => (
                 <tr key={deal.id} className="hover:bg-zinc-800/30 transition-colors group">
                   <td className="px-6 py-4 font-mono text-emerald-400 font-bold">{deal.id}</td>
                   <td className="px-6 py-4 text-zinc-300 font-bold">{deal.customer}</td>
                   <td className="px-6 py-4 text-zinc-500">{deal.event}</td>
                   <td className="px-6 py-4 text-right font-black text-white">Rp {deal.total.toLocaleString('id-ID')}</td>
                   <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => setActiveQuo(deal)}
                        className="px-4 py-1.5 bg-zinc-800 border border-zinc-700 rounded-lg text-[9px] font-black uppercase tracking-widest hover:border-emerald-500 hover:text-emerald-500 transition-all"
                      >
                         Konfirmasi Deal
                      </button>
                   </td>
                 </tr>
               ))}
             </tbody>
           </table>
        </div>
      )}
    </div>
  );
};

export default Transaksi;
