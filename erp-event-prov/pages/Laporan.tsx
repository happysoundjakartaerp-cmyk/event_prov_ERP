
import React, { useState } from 'react';
import Icon from '../components/ui/Icon';
import CurrencyInput from '../components/ui/CurrencyInput';

export type ReportType = 'transaksi' | 'laba-rugi-periodik' | 'laba-rugi-event' | 'neraca' | 'arus-kas' | 'jurnal-umum';

// --- SUB-REPORT COMPONENTS ---

const LaporanTransaksi: React.FC = () => (
  <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl shadow-xl relative overflow-hidden">
    <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-3xl -mt-10 -mr-10"></div>
    <h2 className="text-2xl font-black text-white uppercase tracking-tighter mb-4">Laporan <span className="text-emerald-500">Transaksi</span></h2>
    <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest">Menunggu sinkronisasi data sistem...</p>
  </div>
);

const LaporanLabaRugiPeriodik: React.FC = () => (
  <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl shadow-xl">
    <h2 className="text-2xl font-black text-white uppercase tracking-tighter mb-4">Laba <span className="text-emerald-500">& Rugi</span> (Periodik)</h2>
    <p className="text-zinc-500 font-mono text-xs">Pilih periode di bawah ini untuk mengunduh rincian keuangan.</p>
  </div>
);

const LaporanLabaRugiEvent: React.FC = () => (
  <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl shadow-xl">
    <h2 className="text-2xl font-black text-white uppercase tracking-tighter mb-8">Performa <span className="text-emerald-500">Event</span></h2>
    <div className="max-w-md">
      <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">Cari ID Proyek/Penawaran</label>
      <div className="flex rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950 p-1">
        <input
          type="text"
          placeholder="HSJ/2024/..."
          className="block w-full border-none bg-transparent text-zinc-100 focus:ring-0 sm:text-sm px-4"
        />
        <button
          type="button"
          className="bg-emerald-600 text-white px-6 py-2 rounded-lg font-bold uppercase tracking-widest text-[10px] hover:bg-emerald-500 transition-colors"
        >
          ANALISIS
        </button>
      </div>
    </div>
  </div>
);

const LaporanNeraca: React.FC = () => (
  <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl shadow-xl">
    <h2 className="text-2xl font-black text-white uppercase tracking-tighter mb-4">Sistem <span className="text-emerald-500">Neraca</span></h2>
    <p className="text-zinc-500 italic">Metrik stabilitas keuangan berdasarkan aset dan kewajiban saat ini.</p>
  </div>
);

const LaporanArusKas: React.FC = () => (
  <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl shadow-xl">
    <h2 className="text-2xl font-black text-white uppercase tracking-tighter mb-4">Analisis <span className="text-emerald-500">Aliran Dana</span></h2>
    <p className="text-zinc-500">Visualisasi aliran dana masuk dan keluar.</p>
  </div>
);

const JurnalUmum: React.FC = () => {
  const [showForm, setShowForm] = useState(false);
  
  // Form values
  const [tanggal, setTanggal] = useState('');
  const [deskripsi, setDeskripsi] = useState('');
  const [ref, setRef] = useState('');
  const [debit, setDebit] = useState(0);
  const [kredit, setKredit] = useState(0);

  const handleReset = () => {
    setTanggal('');
    setDeskripsi('');
    setRef('');
    setDebit(0);
    setKredit(0);
    setShowForm(false);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Entri jurnal berhasil disimpan!');
    handleReset();
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl shadow-xl animate-in fade-in duration-500">
      {showForm ? (
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b border-zinc-800 pb-6">
            <button 
              onClick={handleReset}
              className="flex items-center text-[10px] font-black uppercase tracking-widest text-zinc-500 hover:text-emerald-400 transition-all group"
            >
              <Icon name="ChevronLeft" className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" />
              Kembali ke Daftar
            </button>
            <h2 className="text-xl font-black text-white uppercase tracking-tighter">Entri <span className="text-emerald-500">Jurnal Manual</span></h2>
          </div>

          <form onSubmit={handleSave} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-1">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-500">Tanggal Rekaman</label>
                <input 
                  required
                  type="date" 
                  value={tanggal}
                  onChange={(e) => setTanggal(e.target.value)}
                  className="block w-full rounded-xl border-zinc-800 bg-zinc-950 text-zinc-100 focus:border-emerald-500 focus:ring-emerald-500 text-sm p-3 transition-all" 
                />
              </div>
              <div className="md:col-span-2 space-y-1">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-500">Deskripsi Transaksi</label>
                <input 
                  required
                  type="text" 
                  placeholder="Keterangan rincian jurnal..."
                  value={deskripsi}
                  onChange={(e) => setDeskripsi(e.target.value)}
                  className="block w-full rounded-xl border-zinc-800 bg-zinc-950 text-zinc-100 focus:border-emerald-500 focus:ring-emerald-500 text-sm p-3 transition-all" 
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-1">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-500">Referensi / Ref</label>
                <input 
                  type="text" 
                  placeholder="ID Ref / Kode Akun"
                  value={ref}
                  onChange={(e) => setRef(e.target.value)}
                  className="block w-full rounded-xl border-zinc-800 bg-zinc-950 text-zinc-100 focus:border-emerald-500 focus:ring-emerald-500 text-sm p-3 transition-all" 
                />
              </div>
              <div className="space-y-1">
                <CurrencyInput 
                  id="debit-input"
                  label="Nilai Debit"
                  value={debit}
                  onValueChange={setDebit}
                />
              </div>
              <div className="space-y-1">
                <CurrencyInput 
                  id="kredit-input"
                  label="Nilai Kredit"
                  value={kredit}
                  onValueChange={setKredit}
                />
              </div>
            </div>

            <div className="flex justify-end pt-4 space-x-4 border-t border-zinc-800">
              <button 
                type="button" 
                onClick={handleReset} 
                className="px-6 py-2 text-[10px] font-bold uppercase tracking-widest text-zinc-500 hover:text-zinc-200 transition-colors"
              >
                Batal
              </button>
              <button 
                type="submit" 
                className="px-10 py-3 bg-gradient-to-r from-emerald-600 to-green-500 rounded-xl text-white font-black uppercase tracking-tighter shadow-lg shadow-emerald-900/20 hover:scale-[1.02] transition-all text-xs"
              >
                SIMPAN JURNAL
              </button>
            </div>
          </form>
        </div>
      ) : (
        <>
          <div className="flex justify-between items-center mb-8 border-b border-zinc-800 pb-6">
            <div>
              <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Jurnal <span className="text-emerald-500">Umum</span></h2>
              <p className="text-xs text-zinc-500 font-mono mt-1 uppercase tracking-widest">Sistem Buku Besar v1.0</p>
            </div>
            <button 
              onClick={() => setShowForm(true)}
              className="flex items-center px-6 py-3 bg-gradient-to-r from-emerald-600 to-green-500 text-white rounded-xl hover:shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all font-bold uppercase tracking-widest text-[10px]"
            >
              <Icon name="PlusCircle" className="w-4 h-4 mr-2" />
              Input Jurnal
            </button>
          </div>
          
          <div className="overflow-x-auto border border-zinc-800 rounded-xl bg-zinc-950/50">
            <table className="min-w-full divide-y divide-zinc-800">
              <thead className="bg-zinc-900">
                <tr className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">
                  <th className="px-6 py-4 text-left">Waktu</th>
                  <th className="px-6 py-4 text-left">Deskripsi</th>
                  <th className="px-6 py-4 text-left">Ref</th>
                  <th className="px-6 py-4 text-right">Debit</th>
                  <th className="px-6 py-4 text-right">Kredit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                 <tr>
                   <td colSpan={5} className="px-6 py-12 text-center text-xs text-zinc-600 font-mono tracking-widest uppercase">
                      Buffer Kosong: Tidak Ada Rekaman Transaksi Ditemukan
                   </td>
                 </tr>
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};


// --- MAIN COMPONENT ---

interface LaporanProps {
  type: ReportType;
}

const Laporan: React.FC<LaporanProps> = ({ type }) => {
  const renderReportContent = () => {
    switch (type) {
      case 'transaksi': return <LaporanTransaksi />;
      case 'laba-rugi-periodik': return <LaporanLabaRugiPeriodik />;
      case 'laba-rugi-event': return <LaporanLabaRugiEvent />;
      case 'neraca': return <LaporanNeraca />;
      case 'arus-kas': return <LaporanArusKas />;
      case 'jurnal-umum': return <JurnalUmum />;
      default: return <div className="p-4 text-red-500 font-mono">KESALAHAN KRITIS: MODUL TIDAK DITEMUKAN</div>;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {renderReportContent()}
    </div>
  );
};

export default Laporan;
