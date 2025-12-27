
import React, { useState } from 'react';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import Dashboard from './pages/Dashboard';
import Penawaran from './pages/Penawaran';
import Transaksi from './pages/Transaksi';
import Pembelian from './pages/Pembelian';
import Laporan from './pages/Laporan';
import ProgressPelaksanaan from './pages/ProgressPelaksanaan';
import SetupPerusahaan from './pages/setup/SetupPerusahaan';
import SetupAkun from './pages/setup/SetupAkun';
import SetupProduk from './pages/setup/SetupProduk';
import SetupPelanggan from './pages/setup/SetupPelanggan';
import SetupSupplier from './pages/setup/SetupSupplier';
import SetupKaryawan from './pages/setup/SetupKaryawan';
import SetupSatuan from './pages/setup/SetupSatuan';
import ManajemenUser from './pages/system/ManajemenUser';
import ManajemenData from './pages/system/ManajemenData';

export type Page = 
  | 'Dashboard' 
  | 'Penawaran' | 'Transaksi' | 'Pembelian' | 'Progress Pelaksanaan'
  | 'Laporan Transaksi' | 'Laporan Laba-Rugi Periodik' | 'Laporan Laba-Rugi Event' | 'Neraca' | 'Arus Kas' | 'Jurnal Umum'
  | 'Data Perusahaan' | 'Data Akun' | 'Data Produk' | 'Data Pelanggan' | 'Data Supplier' | 'Data Karyawan' | 'Data Satuan'
  | 'Manajemen User' | 'Manajemen Data';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<Page>('Dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const renderContent = () => {
    switch (activePage) {
      case 'Dashboard': return <Dashboard />;
      case 'Penawaran': return <Penawaran />;
      case 'Transaksi': return <Transaksi />;
      case 'Pembelian': return <Pembelian />;
      case 'Progress Pelaksanaan': return <ProgressPelaksanaan />;
      case 'Data Perusahaan': return <SetupPerusahaan onBack={() => setActivePage('Dashboard')} />;
      case 'Data Akun': return <SetupAkun />;
      case 'Data Produk': return <SetupProduk />;
      case 'Data Pelanggan': return <SetupPelanggan />;
      case 'Data Supplier': return <SetupSupplier />;
      case 'Data Karyawan': return <SetupKaryawan />;
      case 'Data Satuan': return <SetupSatuan />;
      case 'Manajemen User': return <ManajemenUser />;
      case 'Manajemen Data': return <ManajemenData />;
      
      // Laporan
      case 'Laporan Transaksi': return <Laporan type="transaksi" />;
      case 'Laporan Laba-Rugi Periodik': return <Laporan type="laba-rugi-periodik" />;
      case 'Laporan Laba-Rugi Event': return <Laporan type="laba-rugi-event" />;
      case 'Neraca': return <Laporan type="neraca" />;
      case 'Arus Kas': return <Laporan type="arus-kas" />;
      case 'Jurnal Umum': return <Laporan type="jurnal-umum" />;
      
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-zinc-950 text-zinc-100 overflow-hidden font-sans">
      <Header onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />

      <div className="flex flex-1 overflow-hidden relative">
        {/* Sidebar dengan dukungan Mobile Drawer */}
        <Sidebar 
          activePage={activePage} 
          setActivePage={(page) => {
            setActivePage(page);
            setIsMobileMenuOpen(false); // Tutup menu otomatis setelah klik di mobile
          }} 
          isMobileOpen={isMobileMenuOpen}
          onCloseMobile={() => setIsMobileMenuOpen(false)}
        />

        {/* Overlay untuk Mobile */}
        {isMobileMenuOpen && (
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          ></div>
        )}

        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-zinc-900 via-zinc-950 to-black p-4 sm:p-6 lg:p-8 custom-scrollbar">
          <div className="w-full mx-auto min-h-full">
            {renderContent()}
          </div>
        </main>
      </div>

      <footer className="py-1.5 border-t border-zinc-800 bg-zinc-950 flex flex-col items-center space-y-0.5 z-20">
        <div className="flex items-center space-x-2">
          <div className="h-px w-4 bg-emerald-500/20"></div>
          <span className="text-[8px] font-black uppercase tracking-[0.3em] text-zinc-500">
            INTEGRATED <span className="text-emerald-500/60">ERP</span> SYSTEM
          </span>
          <div className="h-px w-4 bg-emerald-500/20"></div>
        </div>
        <p className="text-[7px] font-mono text-zinc-600 lowercase tracking-widest leading-none">
          {new Date().getFullYear()} &copy; <span className="text-zinc-500">mangale_development</span>
        </p>
      </footer>
    </div>
  );
};

export default App;
