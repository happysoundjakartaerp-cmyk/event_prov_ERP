
import React from 'react';
import Icon from '../../components/ui/Icon';

const ManajemenData: React.FC = () => {
  return (
    <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl shadow-xl max-w-2xl animate-in fade-in duration-500">
      <h2 className="text-2xl font-black mb-8 text-white uppercase tracking-tighter flex items-center">
        <Icon name="Database" className="w-8 h-8 mr-3 text-emerald-500" />
        TERMINAL DATA <span className="text-emerald-500 ml-2">UTAMA</span>
      </h2>
      <div className="space-y-8">
          <div className="p-6 bg-zinc-950/50 border border-zinc-800 rounded-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-3xl -mt-10 -mr-10 transition-all group-hover:bg-emerald-500/10"></div>
              <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-widest mb-3">Sinkronisasi & Pemulihan</h3>
              <p className="text-xs text-zinc-500 font-mono mb-6 leading-relaxed uppercase tracking-widest">Manajemen aliran data eksternal. Kompatibel dengan sistem warisan format .CSV.</p>
              <div className="flex flex-wrap gap-4">
                   <button type="button" className="inline-flex items-center px-6 py-3 bg-emerald-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl shadow-[0_0_15px_rgba(16,185,129,0.2)] hover:bg-emerald-500 transition-all">
                      <Icon name="Upload" className="w-4 h-4 mr-2" />
                      Impor Data (CSV)
                  </button>
                   <button type="button" className="inline-flex items-center px-6 py-3 bg-zinc-900 border border-zinc-800 text-zinc-400 text-[10px] font-black uppercase tracking-widest rounded-xl hover:text-white hover:border-zinc-700 transition-all">
                      <Icon name="Download" className="w-4 h-4 mr-2" />
                      Ekstrak Rekaman
                  </button>
              </div>
          </div>
          
          <div className="p-6 bg-red-950/10 border border-red-900/20 rounded-2xl">
               <h3 className="text-sm font-bold text-red-500 uppercase tracking-widest mb-3">Reset Total</h3>
               <p className="text-xs text-zinc-600 font-mono mb-6 leading-relaxed uppercase">PERINGATAN: Instruksi ini akan menghapus semua arsip transaksi dari buffer sistem. Tindakan ini tidak dapat dibatalkan.</p>
               <button type="button" className="inline-flex items-center px-6 py-3 bg-red-900/20 border border-red-900/50 text-red-400 text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-red-600 hover:text-white transition-all">
                  <Icon name="Trash2" className="w-4 h-4 mr-2" />
                  Kosongkan Database
              </button>
          </div>
      </div>
    </div>
  );
};

export default ManajemenData;
