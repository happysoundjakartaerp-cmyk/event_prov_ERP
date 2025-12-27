import React, { useState, useEffect } from 'react';
import Icon from '../../components/ui/Icon';
import CurrencyInput from '../../components/ui/CurrencyInput';

interface Employee {
  ID_Karyawan: string;
  Nama_Lengkap: string;
  Jabatan: string;
  Gaji_Pokok: number;
  Status: string;
}

const SetupKaryawan: React.FC = () => {
  const [showForm, setShowForm] = useState(false);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const [formData, setFormData] = useState({
    Nama_Lengkap: '',
    Jabatan: 'Technical Crew',
    Gaji_Pokok: 0,
    Status: 'Aktif'
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setIsLoading(true);
    // @ts-ignore
    window.runGAS('getAllEmployees').then((res: Employee[]) => {
      setEmployees(res || []);
      setIsLoading(false);
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    // @ts-ignore
    window.runGAS('saveEmployee', formData).then((res: any) => {
      if (res.success) {
        alert('Data Personil Berhasil Disimpan: ' + res.id);
        setShowForm(false);
        loadData();
        setFormData({ Nama_Lengkap: '', Jabatan: 'Technical Crew', Gaji_Pokok: 0, Status: 'Aktif' });
      }
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center border-b border-zinc-800 pb-6">
        <div>
          <h2 className="text-3xl font-black text-white uppercase tracking-tighter">SUMBER DAYA <span className="text-emerald-500">MANUSIA</span></h2>
          <p className="text-xs font-mono text-zinc-500 mt-1 uppercase tracking-widest">Sistem personil & penggajian ({employees.length} Records)</p>
        </div>
        {!showForm && (
          <button 
            onClick={() => setShowForm(true)}
            className="flex items-center px-6 py-3 bg-gradient-to-r from-emerald-600 to-green-500 text-white rounded-xl font-bold uppercase tracking-widest text-xs shadow-lg transition-all hover:scale-105 shadow-emerald-900/20"
          >
            <Icon name="PlusCircle" className="w-5 h-5 mr-2" />
            Tambah Personil
          </button>
        )}
      </div>

      {showForm && (
        <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl shadow-2xl relative animate-in slide-in-from-top-4">
          <button onClick={() => setShowForm(false)} className="mb-6 flex items-center text-[10px] font-black uppercase tracking-widest text-zinc-500 hover:text-emerald-400">
             <Icon name="ChevronLeft" className="w-4 h-4 mr-1" /> Kembali ke Tabel
          </button>
          <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Nama Lengkap</label>
              <input 
                type="text" required value={formData.Nama_Lengkap}
                onChange={(e) => setFormData({...formData, Nama_Lengkap: e.target.value})}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm focus:border-emerald-500 outline-none text-white font-bold" 
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Jabatan</label>
              <input 
                type="text" required value={formData.Jabatan}
                onChange={(e) => setFormData({...formData, Jabatan: e.target.value})}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm focus:border-emerald-500 outline-none text-white font-bold" 
              />
            </div>
            <div className="space-y-1">
               <CurrencyInput 
                 id="salary-base"
                 label="Gaji Pokok (Rp.)"
                 value={formData.Gaji_Pokok}
                 onValueChange={(v) => setFormData({...formData, Gaji_Pokok: v})}
               />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Status Personil</label>
              <select 
                value={formData.Status}
                onChange={(e) => setFormData({...formData, Status: e.target.value})}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm focus:border-emerald-500 outline-none text-white font-bold"
              >
                <option>Aktif</option>
                <option>Cuti</option>
                <option>Non-Aktif</option>
              </select>
            </div>
            <div className="col-span-1 md:col-span-2 flex justify-end pt-4 border-t border-zinc-800">
               <button type="submit" className="px-12 py-3 bg-emerald-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-emerald-500 transition-all">
                  Rekrut Personil
               </button>
            </div>
          </form>
        </div>
      )}
      
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl shadow-xl overflow-hidden min-h-[400px]">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center p-20 space-y-4">
            <div className="w-10 h-10 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin"></div>
            <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Memetakan Personil...</p>
          </div>
        ) : (
          <table className="min-w-full divide-y divide-zinc-800">
            <thead className="bg-zinc-950">
              <tr>
                <th className="px-6 py-4 text-left text-[10px] font-bold text-zinc-500 uppercase tracking-widest">ID Personil</th>
                <th className="px-6 py-4 text-left text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Nama Lengkap</th>
                <th className="px-6 py-4 text-left text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Jabatan</th>
                <th className="px-6 py-4 text-right text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Gaji Pokok</th>
                <th className="px-6 py-4 text-left text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {employees.length > 0 ? employees.map((emp) => (
                <tr key={emp.ID_Karyawan} className="hover:bg-zinc-800/30 transition-colors group">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-mono font-bold text-emerald-400">{emp.ID_Karyawan}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-200 font-black">{emp.Nama_Lengkap}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-xs text-zinc-400 font-bold uppercase tracking-tighter">
                     <span className="group-hover:text-zinc-100 transition-colors">{emp.Jabatan}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-mono font-black text-emerald-500">Rp {Number(emp.Gaji_Pokok || 0).toLocaleString('id-ID')}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                     <span className={`px-2 py-0.5 text-[9px] font-black rounded uppercase tracking-[0.2em] border ${emp.Status === 'Aktif' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' : 'bg-red-500/10 text-red-400 border-red-500/30'}`}>
                        {emp.Status}
                     </span>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={5} className="p-20 text-center text-zinc-600 text-[10px] font-mono uppercase tracking-[0.5em]">Belum Ada Personil Terdaftar</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
        <div className="p-4 bg-zinc-950/20 text-center">
            <span className="text-[8px] font-mono text-zinc-700 uppercase tracking-[0.5em]">Human Resource Digital Ledger v3.0</span>
        </div>
      </div>
    </div>
  );
};

export default SetupKaryawan;