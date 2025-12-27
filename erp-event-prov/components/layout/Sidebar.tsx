
import React, { useState } from 'react';
import Icon, { IconType } from '../ui/Icon';
import { Page } from '../../App';

interface SidebarProps {
  activePage: Page;
  setActivePage: (page: Page) => void;
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
}

interface NavItem {
  label: string;
  icon: IconType;
  children?: { label: string; internalLabel: Page; icon?: IconType }[];
  isPage?: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ activePage, setActivePage, isMobileOpen, onCloseMobile }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  
  // Memastikan label selalu terlihat di mobile meskipun isCollapsed di desktop aktif
  const showLabels = !isCollapsed || isMobileOpen;

  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    'Laporan': false,
    'Data Master': false,
    'Atur Sistem': false,
  });

  const toggleGroup = (label: string) => {
    // Jika sedang collapse dan ingin buka grup, maka expand sidebar dulu (untuk desktop)
    if (isCollapsed && !isMobileOpen) {
      setIsCollapsed(false);
    }
    setExpandedGroups(prev => ({ ...prev, [label]: !prev[label] }));
  };

  const navItems: NavItem[] = [
    { label: 'Dashboard', icon: 'Dashboard', isPage: true },
    { label: 'Penawaran', icon: 'FileText', isPage: true },
    { label: 'Transaksi', icon: 'Layers', isPage: true },
    { label: 'Pembelian', icon: 'ShoppingCart', isPage: true },
    { label: 'Progress Pelaksanaan', icon: 'TrendingUp', isPage: true },
    {
      label: 'Laporan',
      icon: 'BarChart',
      children: [
        { label: 'Laporan Transaksi', internalLabel: 'Laporan Transaksi', icon: 'Layers' },
        { label: 'Laba-Rugi Periodik', internalLabel: 'Laporan Laba-Rugi Periodik', icon: 'BarChart' },
        { label: 'Laba-Rugi Event', internalLabel: 'Laporan Laba-Rugi Event', icon: 'TrendingUp' },
        { label: 'Neraca', internalLabel: 'Neraca', icon: 'FileText' },
        { label: 'Arus Kas', internalLabel: 'Arus Kas', icon: 'DollarSign' },
        { label: 'Jurnal Umum', internalLabel: 'Jurnal Umum', icon: 'Book' },
      ]
    },
    {
      label: 'Data Master',
      icon: 'Database',
      children: [
        { label: 'Data Perusahaan', internalLabel: 'Data Perusahaan', icon: 'Building' },
        { label: 'Data Akun', internalLabel: 'Data Akun', icon: 'Database' },
        { label: 'Data Produk', internalLabel: 'Data Produk', icon: 'Package' },
        { label: 'Data Pelanggan', internalLabel: 'Data Pelanggan', icon: 'Users' },
        { label: 'Data Supplier', internalLabel: 'Data Supplier', icon: 'Truck' },
        { label: 'Data Karyawan', internalLabel: 'Data Karyawan', icon: 'UserCheck' },
        { label: 'Data Satuan', internalLabel: 'Data Satuan', icon: 'Box' },
      ]
    },
    {
      label: 'Atur Sistem',
      icon: 'Settings',
      children: [
        { label: 'Manajemen User', internalLabel: 'Manajemen User', icon: 'Users' },
        { label: 'Manajemen Data', internalLabel: 'Manajemen Data', icon: 'Database' },
      ]
    }
  ];

  return (
    <aside className={`
      fixed inset-y-0 left-0 z-50 transition-all duration-300 ease-in-out flex-shrink-0 flex flex-col bg-zinc-950 border-r border-zinc-800 shadow-2xl
      lg:relative lg:translate-x-0
      ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}
      ${isCollapsed ? 'lg:w-20' : 'w-64'}
    `}>
      {/* Sidebar Header (Mobile Close Button) */}
      <div className="p-4 flex lg:hidden justify-between items-center bg-zinc-900/50">
        <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500">Menu Navigasi</span>
        <button onClick={onCloseMobile} className="p-1 text-zinc-500 hover:text-white">
          <Icon name="X" className="w-5 h-5" />
        </button>
      </div>

      {/* Collapse Toggle (Desktop) */}
      <div className="p-4 hidden lg:flex justify-end">
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2 rounded-xl bg-zinc-900/50 text-zinc-500 hover:text-emerald-400 hover:bg-zinc-800 transition-all"
        >
          <Icon 
            name={isCollapsed ? 'ChevronRight' : 'ChevronLeft'} 
            className="w-4 h-4" 
          />
        </button>
      </div>
      
      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto py-2 px-3 space-y-1 custom-scrollbar overflow-x-hidden">
        {navItems.map((item) => (
          <div key={item.label} className="mb-1">
            {item.isPage ? (
              <button
                onClick={() => setActivePage(item.label as Page)}
                className={`w-full flex items-center p-3 rounded-xl transition-all group ${
                  activePage === item.label
                    ? 'bg-emerald-600/10 text-emerald-400 border border-emerald-500/20 shadow-[inset_0_0_12px_rgba(16,185,129,0.05)]'
                    : 'text-zinc-500 hover:text-zinc-100 hover:bg-zinc-900 border border-transparent'
                } ${!showLabels ? 'justify-center' : ''}`}
              >
                <Icon name={item.icon} className={`w-5 h-5 flex-shrink-0 transition-transform group-hover:scale-110 ${activePage === item.label ? 'text-emerald-400' : 'text-zinc-600'}`} />
                {showLabels && <span className="ml-3 text-sm font-bold tracking-tight text-left truncate">{item.label}</span>}
                {showLabels && activePage === item.label && (
                   <div className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]"></div>
                )}
              </button>
            ) : (
              <div className="space-y-1 mt-4">
                <button
                  onClick={() => toggleGroup(item.label)}
                  className={`w-full flex items-center p-3 transition-colors ${!showLabels ? 'justify-center' : 'justify-between'} ${expandedGroups[item.label] ? 'text-emerald-500/80' : 'text-zinc-600 hover:text-emerald-400'}`}
                >
                  <div className="flex items-center">
                    <Icon name={item.icon} className={`w-5 h-5 flex-shrink-0 transition-transform group-hover:scale-110 ${expandedGroups[item.label] ? 'text-emerald-500' : 'text-zinc-700'}`} />
                    {showLabels && <span className="ml-3 text-[10px] font-black uppercase tracking-[0.2em]">{item.label}</span>}
                  </div>
                  {showLabels && (
                    <Icon 
                      name={expandedGroups[item.label] ? 'ChevronDown' : 'ChevronRight'} 
                      className="w-3 h-3" 
                    />
                  )}
                </button>
                {showLabels && expandedGroups[item.label] && (
                  <div className="space-y-1 ml-2 pl-2 border-l border-zinc-800/50 animate-in slide-in-from-top-2 duration-300">
                    {item.children?.map((child) => (
                      <button
                        key={child.label}
                        onClick={() => setActivePage(child.internalLabel)}
                        className={`w-full flex items-center p-2.5 rounded-lg text-xs font-bold transition-all ${
                          activePage === child.internalLabel
                            ? 'bg-zinc-900 text-emerald-400 border border-zinc-800'
                            : 'text-zinc-500 hover:text-zinc-200 hover:bg-zinc-900/50'
                        }`}
                      >
                        {child.icon && <Icon name={child.icon} className={`w-3.5 h-3.5 mr-3 ${activePage === child.internalLabel ? 'text-emerald-500' : 'text-zinc-700'}`} />}
                        <span className="truncate">{child.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Sidebar Footer */}
      {showLabels && (
        <div className="p-4 border-t border-zinc-900 mt-auto">
          <div className="bg-zinc-900/30 rounded-xl p-3 border border-zinc-800/50">
             <p className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest text-center mb-1">Session v1.2</p>
             <div className="h-1 w-full bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500/40 w-3/4"></div>
             </div>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
