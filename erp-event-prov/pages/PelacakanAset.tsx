
import React from 'react';
import Icon from '../components/ui/Icon';

const PelacakanAset: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-end justify-between border-b border-zinc-800 pb-4">
        <h1 className="text-2xl font-black uppercase text-white tracking-widest flex items-center">
          <Icon name="MapPin" className="w-8 h-8 mr-3 text-emerald-500" />
          PELACAKAN <span className="text-emerald-500 ml-2">ASET</span>
        </h1>
      </div>
      
      <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl shadow-2xl relative overflow-hidden h-[600px] flex items-center justify-center">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
           <div className="w-64 h-64 border border-emerald-500/20 rounded-full animate-ping"></div>
        </div>
        
        <div className="relative z-10 text-center">
          <div className="bg-zinc-950/80 backdrop-blur-md p-8 rounded-3xl border border-zinc-800 shadow-2xl">
            <Icon name="Cpu" className="w-16 h-16 text-emerald-500 mx-auto mb-6 animate-pulse" />
            <h2 className="text-xl font-black text-white uppercase tracking-tighter mb-2">Uplink Satelit Aktif</h2>
            <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest leading-relaxed">
              Integrasi Antarmuka Google Maps Menunggu Sinkronisasi Protokol...<br/>
              Menunggu Aliran Data Spasial.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PelacakanAset;
