
import React, { useState, useMemo } from 'react';
import Icon from '../components/ui/Icon';
import CurrencyInput from '../components/ui/CurrencyInput';
import SearchableSelect from '../components/ui/SearchableSelect';

// --- DATA MASTER ---
const PRODUCT_DATABASE = [
  { code: 'J-001', name: 'Jasa Ahli Audio Lvl 1', price: 1500000, type: 'Jasa Ahli' },
  { code: 'J-002', name: 'Jasa Ahli Visual Lvl 1', price: 1750000, type: 'Jasa Ahli' },
  { code: 'B-001', name: 'Mixer Digital Yamaha TF5', price: 45000000, type: 'Penjualan' },
  { code: 'S-001', name: 'Sewa Rigging Stage 8x6', price: 15000000, type: 'Penyewaan' },
];

const CUSTOMER_DATABASE = [
  { id: 'CUST-001', name: 'PT. Telekomunikasi Indonesia', contact: 'Ahmad Faisal', position: 'Manager Procurement' },
  { id: 'CUST-002', name: 'PT. Bank Central Asia Tbk', contact: 'Siska Amelia', position: 'Head of Event Marketing' },
];

interface LineItem { 
  id: number; 
  code: string; 
  name: string; 
  qty: number; 
  price: number; 
  discount: number; 
}

// --- TEMPLATE CETAK SURAT PENAWARAN (A4) ---
const QuotationPrintView: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  data: {
    customer: any;
    Nama_Event: string;
    items: LineItem[];
    Grand_Total: number;
    userName: string;
    userPosition: string;
  }
}> = ({ isOpen, onClose, data }) => {
  if (!isOpen) return null;

  const headerImg = "assets/header_kop_surat.png";
  const footerImg = "assets/footer_kop_surat.png";
  const watermarkImg = "assets/watermark_logo.png";
  
  const currentYear = new Date().getFullYear();
  const today = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  const quoNumber = `HSJ/QUO/${currentYear}/001`;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-zinc-950/95 backdrop-blur-xl p-4 overflow-y-auto print:p-0 print:bg-white print:static">
      
      <div id="quotation-paper" className="bg-white w-[210mm] min-h-[297mm] shadow-2xl relative print:shadow-none print:w-[210mm] print:min-h-0 overflow-visible flex flex-col font-sans text-black">
        
        {/* REPEATABLE HEADER (Print Mode) */}
        <div className="print-header hidden print:block">
          <img src={headerImg} alt="Header" className="w-full h-[45mm] object-fill" />
        </div>

        {/* SCREEN-ONLY HEADER */}
        <div className="block print:hidden absolute top-0 left-0 w-full h-[45mm] z-10">
          <img src={headerImg} alt="Header" className="w-full h-full object-fill" />
        </div>

        {/* REPEATABLE FOOTER (Print Mode) */}
        <div className="print-footer hidden print:block">
          <img src={footerImg} alt="Footer" className="w-full h-[35mm] object-fill" />
          <div className="page-number-box">
             Halaman <span className="page-current"></span> dari <span className="page-total"></span>
          </div>
        </div>

        {/* SCREEN-ONLY FOOTER */}
        <div className="block print:hidden absolute bottom-0 left-0 w-full h-[35mm] z-10">
          <img src={footerImg} alt="Footer" className="w-full h-full object-fill" />
        </div>

        {/* WATERMARK LOGO */}
        <div className="watermark-container">
          <img src={watermarkImg} alt="Watermark" className="w-[140mm] h-auto object-contain opacity-[0.05]" />
        </div>

        {/* CONTENT AREA */}
        <div className="content-area relative z-20 flex-1 p-[50mm_25mm_40mm_25mm] text-black text-[11pt] leading-[1.6]">
          
          {/* META INFO (Tanggal, Nomor, Perihal) */}
          <div className="mb-10 block text-black">
            <table className="w-full border-none text-[11pt] border-collapse">
              <tbody>
                <tr>
                  <td className="w-[80px] font-bold py-0.5 border-none align-top text-black">Tanggal</td>
                  <td className="w-[15px] py-0.5 border-none align-top text-black">:</td>
                  <td className="py-0.5 border-none align-top text-black">{today}</td>
                </tr>
                <tr>
                  <td className="font-bold py-0.5 border-none align-top text-black">Nomor</td>
                  <td className="py-0.5 border-none align-top text-black">:</td>
                  <td className="py-0.5 border-none align-top font-mono text-black">{quoNumber}</td>
                </tr>
                <tr>
                  <td className="font-bold py-0.5 border-none align-top text-black">Perihal</td>
                  <td className="py-0.5 border-none align-top text-black">:</td>
                  <td className="py-0.5 border-none align-top font-bold text-black border-b border-black">Surat Penawaran {data.Nama_Event || '[Nama Event]'}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* PENERIMA */}
          <div className="mb-8 text-black">
            <p>Yth. <span className="font-bold">{data.customer?.description || '[Nama PIC]'}</span></p>
            <p><span className="font-bold">{data.customer?.role || '[Jabatan]'}</span></p>
            <p className="font-bold uppercase tracking-wide">{data.customer?.label || '[Nama Perusahaan/Organisasi]'}</p>
          </div>

          {/* PEMBUKAAN */}
          <div className="mb-6 text-black">
            <p>Dengan hormat,</p>
            <p className="mt-2 text-justify">
              Happy Sound Jakarta hadir untuk mentransformasi visi acara Anda menjadi realitas yang berkesan melalui dukungan teknologi produksi dan para ahli terbaik dari kami. Berikut adalah rincian penawaran untuk kebutuhan event Bapak/Ibu:
            </p>
          </div>

          {/* TABEL RINCIAN */}
          <div className="mb-6 border border-black overflow-hidden">
            <table className="w-full border-collapse text-[10pt] print-table">
              <thead>
                <tr className="bg-zinc-100 border-b border-black font-bold uppercase text-black">
                  <th className="p-3 text-left w-10 border-r border-black">No</th>
                  <th className="p-3 text-left border-r border-black">Deskripsi Layanan / Perangkat</th>
                  <th className="p-3 text-center w-20 border-r border-black">Qty</th>
                  <th className="p-3 text-right">Subtotal</th>
                </tr>
              </thead>
              <tbody className="text-black">
                {data.items.map((item, idx) => (
                  <tr key={item.id} className="border-b border-zinc-300 text-black">
                    <td className="p-3 text-center border-r border-black">{idx + 1}</td>
                    <td className="p-3 border-r border-black font-semibold uppercase text-black">{item.name || 'Layanan Produksi HSJ'}</td>
                    <td className="p-3 text-center border-r border-black">{item.qty}</td>
                    <td className="p-3 text-right font-bold text-black">Rp {((item.qty * item.price) * (1 - item.discount/100)).toLocaleString('id-ID')}</td>
                  </tr>
                ))}
                <tr className="bg-zinc-50 font-bold border-t-2 border-black text-black">
                  <td colSpan={3} className="p-3 text-right uppercase border-r border-black">Total Investasi Akhir</td>
                  <td className="p-3 text-right text-lg text-black">Rp {data.Grand_Total.toLocaleString('id-ID')}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* USP SECTION */}
          <div className="mb-10 space-y-3 text-black">
            <h4 className="font-bold text-[11pt] border-b-2 border-zinc-200 inline-block text-black uppercase">Mengapa Happy Sound Jakarta?</h4>
            <div className="space-y-1.5 text-[10.5pt]">
              <p><span className="font-bold w-28 inline-block">Ready-to-Go</span> : Peralatan milik sendiri, menjamin harga kompetitif dan kontrol kualitas tinggi.</p>
              <p><span className="font-bold w-28 inline-block">Reliable</span> : Tim teknis bersertifikat dengan pengalaman di lebih dari 100+ skala event.</p>
              <p><span className="font-bold w-28 inline-block">Support</span> : Konsultasi gratis untuk konsep visual dan pengaturan floor plan.</p>
            </div>
          </div>

          {/* PENUTUP */}
          <div className="mb-14 text-justify text-black">
            <p>
              Besar harapan kami untuk dapat mendiskusikan konsep event Bapak/Ibu secara lebih mendalam melalui pertemuan singkat atau panggilan video. Kami yakin sinergi ini akan menciptakan standar baru bagi kualitas event Anda. Terima kasih atas kepercayaannya. Kami siap menjadi bagian dari suksesnya event Bapak/Ibu.
            </p>
          </div>

          {/* SIGNATURE SECTION */}
          <div className="flex justify-end pr-10">
            <div className="text-center w-64">
              <p className="mb-24">Hormat kami,</p>
              <div className="space-y-0.5">
                <p className="font-bold text-[12pt] border-b-2 border-black inline-block px-8 pb-1 uppercase">{data.userName || 'ANDI WIJAYA'}</p>
                <p className="text-[10pt] font-bold text-zinc-700">{data.userPosition || 'Prod. Lead / Account Manager'}</p>
              </div>
            </div>
          </div>
        </div>

        {/* TOMBOL KONTROL (Hanya Layar) */}
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 p-4 bg-zinc-900/90 border border-zinc-700 rounded-3xl flex items-center gap-4 shadow-2xl print:hidden backdrop-blur-xl z-[150]">
          <button 
            onClick={() => window.print()}
            className="px-10 py-3 bg-emerald-600 text-white font-black uppercase tracking-widest rounded-2xl hover:bg-emerald-500 flex items-center gap-3 transition-all hover:scale-105"
          >
            <Icon name="Printer" className="w-5 h-5" /> CETAK (PDF)
          </button>
          <button 
            onClick={onClose}
            className="px-8 py-3 bg-zinc-800 text-zinc-400 font-black uppercase tracking-widest rounded-2xl hover:text-white transition-all border border-zinc-700"
          >
            TUTUP
          </button>
        </div>
      </div>
      
      {/* CSS PRINT ENGINE */}
      <style>{`
        @media print {
          @page { size: A4; margin: 0; }
          body { background: white !important; margin: 0 !important; counter-reset: page; }
          #root { display: none !important; }
          
          #quotation-paper {
            width: 210mm !important;
            box-shadow: none !important;
            margin: 0 !important;
            padding: 0 !important;
            display: block !important;
            position: relative !important;
            overflow: visible !important;
          }

          .print-header { position: fixed; top: 0; left: 0; width: 100%; height: 45mm; z-index: 100; }
          .print-footer { position: fixed; bottom: 0; left: 0; width: 100%; height: 35mm; z-index: 100; }
          .watermark-container { position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: 0; opacity: 0.05; pointer-events: none; }
          .content-area { position: relative; z-index: 10; padding-top: 45mm !important; padding-bottom: 35mm !important; display: block !important; color: black !important; }

          .page-number-box { position: absolute; bottom: 12mm; right: 25mm; font-size: 8pt; font-family: monospace; color: #666; z-index: 110; }
          .page-current::after { counter-increment: page; content: counter(page); }
          .page-total::after { content: counter(pages); }

          img { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; display: block !important; }
          table, th, td { color: black !important; border-color: black !important; }
          .print\\:hidden { display: none !important; }
        }

        @media screen {
          #quotation-paper { margin: 2rem auto; }
          .watermark-container { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: 0; pointer-events: none; }
        }
      `}</style>
    </div>
  );
};

const Penawaran: React.FC = () => {
  const [showForm, setShowForm] = useState(false);
  const [isPrintOpen, setIsPrintOpen] = useState(false);
  
  // State tersinkronisasi dengan database
  const [ID_Pelanggan, setID_Pelanggan] = useState('');
  const [Nama_Event, setNama_Event] = useState('');
  const [items, setItems] = useState<LineItem[]>([
    { id: Date.now(), code: '', name: '', qty: 1, price: 0, discount: 0 }
  ]);

  const Subtotal = useMemo(() => {
    return items.reduce((acc, item) => acc + (item.qty * item.price) * (1 - item.discount/100), 0);
  }, [items]);

  const handleSelectProduct = (id: number, prodCode: string) => {
    const prod = PRODUCT_DATABASE.find(p => p.code === prodCode);
    if (prod) {
      setItems(items.map(i => i.id === id ? { ...i, code: prod.code, name: prod.name, price: prod.price } : i));
    }
  };

  const productOptions = PRODUCT_DATABASE.map(p => ({
    value: p.code, label: `[${p.code}] ${p.name}`, description: `Harga Master: Rp ${p.price.toLocaleString('id-ID')}`
  }));

  const customerOptions = CUSTOMER_DATABASE.map(c => ({
    value: c.id, label: c.name, description: c.contact, role: c.position
  }));

  const selectedCustomerObj = customerOptions.find(opt => opt.value === ID_Pelanggan);

  const handleSave = () => {
    const payload = {
      ID_Pelanggan,
      Nama_Event,
      Subtotal,
      Pajak: 0,
      Grand_Total: Subtotal,
      items
    };
    
    // @ts-ignore
    window.runGAS('saveQuotation', payload).then(res => {
      if (res.success) {
        alert('Penawaran Berhasil Disimpan: ' + res.id);
        setShowForm(false);
      } else {
        alert('Gagal: ' + res.message);
      }
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <QuotationPrintView 
        isOpen={isPrintOpen}
        onClose={() => setIsPrintOpen(false)}
        data={{
          customer: selectedCustomerObj,
          Nama_Event: Nama_Event,
          items: items,
          Grand_Total: Subtotal,
          userName: 'ANDI WIJAYA',
          userPosition: 'Prod. Lead / Account Manager'
        }}
      />

      <div className="flex items-end justify-between border-b border-zinc-800 pb-4">
        <div>
          <h1 className="text-3xl font-black uppercase text-white tracking-widest leading-none">Manajemen <span className="text-emerald-500">Penawaran</span></h1>
          <p className="text-[10px] font-mono text-zinc-500 mt-1 uppercase tracking-widest">Enterprise Quotation Engine v3.2</p>
        </div>
        {!showForm && (
          <button onClick={() => setShowForm(true)} className="px-6 py-2 bg-emerald-600 text-white rounded-xl font-black uppercase tracking-widest text-[10px] shadow-lg hover:scale-105 transition-all">
            + Buat Penawaran Baru
          </button>
        )}
      </div>

      {showForm ? (
        <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl shadow-2xl relative overflow-hidden animate-in slide-in-from-top-4">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-emerald-500 shadow-[0_0_15px_#10b981]"></div>
          
          <div className="flex justify-between items-center mb-10">
            <button onClick={() => setShowForm(false)} className="text-[10px] font-black uppercase text-zinc-500 hover:text-emerald-400 transition-colors flex items-center group">
              <Icon name="ChevronLeft" className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" /> Kembali ke Arsip
            </button>
            <h2 className="text-xs font-black text-emerald-500 uppercase tracking-widest">Input Penawaran</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            <SearchableSelect label="Pelanggan" options={customerOptions} value={ID_Pelanggan} onChange={setID_Pelanggan} />
            <div className="space-y-1">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Judul Event</label>
              <input type="text" value={Nama_Event} onChange={(e) => setNama_Event(e.target.value)} className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm focus:border-emerald-500 outline-none text-white font-bold" placeholder="Contoh: Gala Dinner Anniversary" />
            </div>
          </div>

          <div className="space-y-3 mb-10">
            <div className="grid grid-cols-12 gap-3 px-3 mb-2 text-[10px] font-black uppercase text-zinc-600">
               <div className="col-span-6">Pilihan Produk/Jasa</div>
               <div className="col-span-2 text-center">Qty</div>
               <div className="col-span-4 text-right pr-4">Subtotal</div>
            </div>
            {items.map((item) => (
              <div key={item.id} className="grid grid-cols-12 gap-3 bg-zinc-950/50 p-3 rounded-2xl border border-zinc-800/50 items-center">
                <div className="col-span-6">
                  <SearchableSelect options={productOptions} value={item.code} onChange={(val) => handleSelectProduct(item.id, val)} />
                </div>
                <div className="col-span-2">
                   <input type="number" value={item.qty} onChange={(e) => setItems(items.map(i => i.id === item.id ? {...i, qty: parseInt(e.target.value)||0} : i))} className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-center text-white font-mono" />
                </div>
                <div className="col-span-4 text-right pr-4">
                  <span className="text-emerald-500 font-mono font-bold text-sm">Rp {((item.qty * item.price) * (1 - item.discount/100)).toLocaleString('id-ID')}</span>
                </div>
              </div>
            ))}
            <button 
              onClick={() => setItems([...items, { id: Date.now(), code: '', name: '', qty: 1, price: 0, discount: 0 }])}
              className="w-full py-3 border-2 border-dashed border-zinc-800 rounded-xl text-zinc-600 hover:text-emerald-500 hover:border-emerald-500/30 transition-all text-[10px] font-black uppercase tracking-widest"
            >
              + Tambah Baris Layanan
            </button>
          </div>

          <div className="mt-12 flex justify-between items-center border-t border-zinc-800 pt-8">
             <div className="text-left">
                <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Estimasi Investasi</p>
                <h3 className="text-2xl font-black text-emerald-500 font-mono">Rp {Subtotal.toLocaleString('id-ID')}</h3>
             </div>
             <div className="flex space-x-4">
                <button 
                    onClick={() => setIsPrintOpen(true)}
                    className="px-8 py-4 bg-zinc-800 text-zinc-400 text-[10px] font-black uppercase tracking-widest rounded-2xl hover:text-white transition-all flex items-center border border-zinc-700"
                >
                    <Icon name="Printer" className="w-4 h-4 mr-2" /> Pratinjau Surat
                </button>
                <button onClick={handleSave} className="px-12 py-4 bg-gradient-to-r from-emerald-600 to-green-500 text-white text-[10px] font-black uppercase tracking-widest rounded-2xl transition-all hover:scale-105 shadow-xl">
                    Simpan Penawaran
                </button>
             </div>
          </div>
        </div>
      ) : (
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl shadow-xl overflow-hidden p-8 text-center text-zinc-500 font-mono text-xs uppercase tracking-widest">
           Pilih "Buat Penawaran" untuk memulai prosedur penulisan surat.
        </div>
      )}
    </div>
  );
};

export default Penawaran;
