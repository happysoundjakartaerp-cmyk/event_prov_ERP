
import React, { useState, useEffect } from 'react';
import Icon from '../components/ui/Icon';

interface ChartItem {
  label: string;
  value: number;
  color: string;
}

interface ActiveEvent {
  id: string;
  name: string;
  customerName: string;
  status: string;
  type: string;
  location: string | null;
}

const formatIDR = (val: number) => `Rp. ${val} Juta`;

const PieChart: React.FC<{ title: string; items: ChartItem[]; showExternalLabels?: boolean }> = ({ title, items, showExternalLabels = true }) => {
  const total = items.reduce((acc, item) => acc + item.value, 0);
  let cumulativePercent = 0;

  const getCoordinatesForPercent = (percent: number) => {
    const x = Math.cos(2 * Math.PI * percent);
    const y = Math.sin(2 * Math.PI * percent);
    return [x, y];
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 p-2 sm:p-4 rounded-2xl shadow-xl flex flex-col h-full overflow-hidden">
      <h3 className="text-[6px] sm:text-[9px] font-black uppercase tracking-[0.2em] text-zinc-500 mb-4 flex items-center">
        <div className="w-1 h-2 bg-emerald-500 mr-2"></div>
        {title}
      </h3>
      
      <div className="relative flex-1 flex items-center justify-center min-h-[100px] sm:min-h-[160px]">
        <svg viewBox="-2 -2 4 4" className="w-full h-full max-h-[220px]">
          {items.map((item, index) => {
            const startPercent = cumulativePercent;
            const percent = item.value / total;
            cumulativePercent += percent;

            const [startX, startY] = getCoordinatesForPercent(startPercent);
            const [endX, endY] = getCoordinatesForPercent(cumulativePercent);
            const largeArcFlag = percent > 0.5 ? 1 : 0;
            const pathData = [
              `M ${startX} ${startY}`,
              `A 1 1 0 ${largeArcFlag} 1 ${endX} ${endY}`,
              `L 0 0`,
            ].join(' ');

            const midPercent = startPercent + (percent / 2);
            const [midX, midY] = getCoordinatesForPercent(midPercent);
            
            const lineStartX = midX * 1.05;
            const lineStartY = midY * 1.05;
            const lineEndX = midX * 1.4;
            const lineEndY = midY * 1.4;
            const textX = midX * 1.55;
            const textY = midY * 1.55;

            return (
              <g key={index} className="group/slice">
                <path d={pathData} fill={item.color} className="hover:opacity-80 transition-opacity cursor-pointer" />
                
                {showExternalLabels && (
                  <g className="pointer-events-none">
                    <path 
                      d={`M ${lineStartX} ${lineStartY} L ${lineEndX} ${lineEndY}`}
                      fill="none"
                      stroke={item.color}
                      strokeWidth="0.015"
                      opacity="0.3"
                    />
                    <text 
                      x={textX} 
                      y={textY} 
                      fill="white" 
                      fontSize="0.12" 
                      fontWeight="900" 
                      textAnchor={textX > 0 ? "start" : "end"}
                      dominantBaseline="middle"
                      className="font-mono"
                    >
                      {formatIDR(item.value)}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
          <circle cx="0" cy="0" r="0.65" className="fill-zinc-900" />
        </svg>
      </div>

      <div className="mt-3 flex flex-wrap justify-center gap-x-2 gap-y-1 border-t border-zinc-800/50 pt-2">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center space-x-1">
            <div className="w-1 h-1 rounded-full" style={{ backgroundColor: item.color }}></div>
            <span className="text-[5px] sm:text-[7px] font-black text-zinc-500 uppercase tracking-tighter">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const GrowthChart: React.FC = () => {
  const data = [120, 135, 128, 142, 148, 150];
  const months = ['Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul'];
  const max = Math.max(...data) * 1.2;

  return (
    <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl shadow-xl h-[250px] flex flex-col">
      <h3 className="text-[8px] sm:text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 mb-6 flex items-center">
        <div className="w-1 h-3 bg-emerald-500 mr-2"></div>
        Grafik Pertumbuhan Usaha
      </h3>
      <div className="flex-1 flex items-end justify-between gap-2 pb-2">
        {data.map((val, idx) => (
          <div key={idx} className="flex-1 flex flex-col items-center group/bar">
            <div 
              className="w-full max-w-[40px] bg-gradient-to-t from-emerald-600/20 to-emerald-500 rounded-t-sm transition-all duration-500 group-hover/bar:brightness-125 relative"
              style={{ height: `${(val / max) * 100}%` }}
            >
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[8px] font-mono text-emerald-400 opacity-0 group-hover/bar:opacity-100 transition-opacity font-bold whitespace-nowrap">
                {formatIDR(val)}
              </div>
            </div>
            <span className="text-[8px] font-mono text-zinc-500 mt-2 uppercase tracking-widest">{months[idx]}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const Dashboard: React.FC = () => {
  const [activeEvents, setActiveEvents] = useState<ActiveEvent[]>([]);
  const [isLoadingEvents, setIsLoadingEvents] = useState(true);

  const mapBounds = { latMin: -6.40, latMax: -6.05, lngMin: 106.65, lngMax: 106.95 };

  useEffect(() => {
    fetchActiveEvents();
  }, []);

  const fetchActiveEvents = () => {
    setIsLoadingEvents(true);
    // @ts-ignore
    window.runGAS('getActiveEvents').then((data: ActiveEvent[]) => {
      setActiveEvents(data || []);
      setIsLoadingEvents(false);
    }).catch(() => setIsLoadingEvents(false));
  };

  const getMapPosition = (location: string | null) => {
    if (!location || !location.includes(',')) return { top: '50%', left: '50%', hidden: true };
    const [lat, lng] = location.split(',').map(n => parseFloat(n.trim()));
    if (isNaN(lat) || isNaN(lng)) return { top: '50%', left: '50%', hidden: true };

    const top = ((mapBounds.latMax - lat) / (mapBounds.latMax - mapBounds.latMin)) * 100;
    const left = ((lng - mapBounds.lngMin) / (mapBounds.lngMax - mapBounds.lngMin)) * 100;
    
    return { 
      top: `${Math.max(5, Math.min(95, top))}%`, 
      left: `${Math.max(5, Math.min(95, left))}%`,
      hidden: false 
    };
  };

  const dummyBankData = [
    { label: 'Kas Utama', value: 15, color: '#10b981' },
    { label: 'BCA Op', value: 250, color: '#3b82f6' },
    { label: 'Mandiri', value: 120, color: '#f59e0b' },
    { label: 'BNI Pay', value: 75, color: '#8b5cf6' },
  ];

  return (
    <div className="space-y-4 sm:space-y-6 animate-in fade-in duration-500">
      
      {/* BARIS 1: Lokasi Aset dan Event Aktif (75/25 Horisontal) */}
      <div className="flex flex-row gap-3 w-full h-[300px] sm:h-[400px]">
        {/* Kolom Peta (75%) */}
        <div className="w-3/4 bg-zinc-900 border border-zinc-800 p-2 sm:p-4 rounded-2xl shadow-xl flex flex-col relative overflow-hidden">
          <div className="flex justify-between items-center mb-2 z-10">
            <h2 className="text-[6px] sm:text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 flex items-center">
              <Icon name="MapPin" className="w-3 h-3 mr-1 text-emerald-500" />
              Lokasi Aset dan Event Aktif
            </h2>
          </div>
          <div className="flex-1 bg-black/40 rounded-xl border border-zinc-800 relative overflow-hidden">
             {activeEvents.map((ev, i) => {
               const pos = getMapPosition(ev.location);
               if (pos.hidden) return null;
               // Logika penamaan marker sesuai instruksi
               const displayName = (ev.type === 'Penjualan') ? ev.customerName : ev.name;
               
               return (
                 <div key={i} className="absolute group cursor-pointer" style={{ top: pos.top, left: pos.left }}>
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-ping absolute"></div>
                    <div className="w-2 h-2 bg-emerald-500 rounded-full relative border border-white/20"></div>
                    <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-1 bg-zinc-950 px-1.5 py-0.5 rounded text-[5px] sm:text-[8px] font-black text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-20 uppercase border border-emerald-500/30">
                      {displayName}
                    </div>
                 </div>
               );
             })}
          </div>
        </div>

        {/* Kolom Feed Event (25%) */}
        <div className="w-1/4 bg-zinc-900 border border-zinc-800 p-2 sm:p-4 rounded-2xl shadow-xl flex flex-col overflow-hidden">
          <h2 className="text-[6px] sm:text-[9px] font-black uppercase tracking-[0.2em] text-zinc-500 mb-3 truncate">
            Feed Event Aktif
          </h2>
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            <div className="space-y-1.5">
              {activeEvents.map((ev, i) => (
                <div key={i} className="bg-zinc-950/50 p-1.5 rounded border border-zinc-800/50">
                  <p className="text-[6px] sm:text-[8px] font-black text-zinc-100 uppercase tracking-tighter truncate leading-tight font-mono">{ev.name}</p>
                  <p className="text-[5px] sm:text-[7px] font-black text-emerald-500 uppercase mt-0.5">{ev.status}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* BARIS 2: Struktur Keuangan (50/50 Horisontal) */}
      <div className="flex flex-row gap-3 w-full h-[220px] sm:h-[320px]">
        <div className="w-1/2">
          <PieChart 
            title="Struktur Pendapatan & Biaya" 
            items={[
              { label: 'Pendapatan', value: 150, color: '#10b981' },
              { label: 'Piutang', value: 25, color: '#f59e0b' },
              { label: 'Biaya', value: 85, color: '#ef4444' },
            ]}
          />
        </div>
        <div className="w-1/2">
          <PieChart 
            title="Profitabilitas & Kewajiban" 
            items={[
              { label: 'Laba Bersih', value: 65, color: '#34d399' },
              { label: 'Utang Usaha', value: 15, color: '#6366f1' },
            ]}
          />
        </div>
      </div>

      {/* BARIS 3: Kas & Bank (50/50 Horisontal - Pie Kiri, Tabel Kanan) */}
      <div className="flex flex-row gap-3 w-full h-[220px] sm:h-[320px]">
        {/* Kolom Kiri: Pie Chart */}
        <div className="w-1/2">
          <PieChart title="Distribusi Kas & Bank" items={dummyBankData} />
        </div>
        {/* Kolom Kanan: Tabel */}
        <div className="w-1/2 bg-zinc-900 border border-zinc-800 p-2 sm:p-4 rounded-2xl shadow-xl flex flex-col overflow-hidden">
            <h2 className="text-[6px] sm:text-[9px] font-black uppercase tracking-[0.2em] text-zinc-500 mb-4 flex items-center">
                <div className="w-1 h-2 bg-emerald-500 mr-2"></div>
                Rincian Saldo Akun
            </h2>
            <div className="flex-1 overflow-y-auto custom-scrollbar">
              <table className="w-full text-left">
                <tbody className="divide-y divide-zinc-800/30">
                  {dummyBankData.map((account, index) => (
                    <tr key={index}>
                      <td className="py-2">
                        <div className="flex items-center space-x-1.5">
                          <div className="w-1 h-1 rounded-full" style={{ backgroundColor: account.color }}></div>
                          <span className="text-[6px] sm:text-[9px] font-black text-zinc-400 uppercase truncate">
                            {account.label}
                          </span>
                        </div>
                      </td>
                      <td className="py-2 text-right">
                        <span className="text-[6px] sm:text-[10px] font-bold text-zinc-100 font-mono">{formatIDR(account.value)}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
        </div>
      </div>

      {/* BARIS 4: Grafik Pertumbuhan */}
      <div className="w-full">
        <GrowthChart />
      </div>
    </div>
  );
};

export default Dashboard;
