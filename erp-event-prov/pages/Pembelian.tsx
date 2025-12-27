
import React, { useState, useMemo } from 'react';
import Icon from '../components/ui/Icon';
import CurrencyInput from '../components/ui/CurrencyInput';

// --- TYPE DEFINITIONS ---
interface LineItem {
  id: number;
  itemName: string;
  quantity: number;
  price: number;
}
interface PurchaseOrder {
    id: string;
    supplier: string;
    date: string;
    total: string;
    status: string;
    lineItems: LineItem[];
}

// --- DUMMY DATA ---
const dummyPurchaseOrders: PurchaseOrder[] = Array.from({ length: 20 }, (_, i) => ({
  id: `HSJ/2024/07/PO/${String(i + 1).padStart(3, '0')}`,
  supplier: ['Vendor Perabotan', 'Distributor Komputer', 'Supplier ATK Cepat', 'Global Music Tech', 'Audio Jaya'][i % 5],
  date: `2024-07-${String((i % 28) + 1).padStart(2, '0')}`,
  total: `Rp ${((i + 1) * 750000).toLocaleString('id-ID')}`,
  status: i % 3 === 0 ? 'Selesai' : i % 3 === 1 ? 'Terkirim Sebagian' : 'Dipesan',
  lineItems: [{id: 1, itemName: 'Komponen Audio Master', quantity: 2, price: 375000 * (i + 1)}]
}));

// --- HELPER COMPONENTS ---
const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
  const baseClasses = 'px-2 inline-flex text-[10px] leading-4 font-bold uppercase tracking-wider rounded-md border';
  let colorClasses = '';
  switch (status) {
    case 'Dipesan': colorClasses = 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'; break;
    case 'Terkirim Sebagian': colorClasses = 'bg-blue-500/10 text-blue-400 border-blue-500/20'; break;
    case 'Selesai': colorClasses = 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'; break;
    default: colorClasses = 'bg-zinc-800 text-zinc-400 border-zinc-700';
  }
  return <span className={`${baseClasses} ${colorClasses}`}>{status}</span>;
};

// --- PREVIEW MODAL COMPONENT ---
const PreviewPOModal: React.FC<{ 
  isOpen: boolean; 
  onClose: () => void; 
  supplier: string; 
  items: LineItem[];
  total: number;
}> = ({ isOpen, onClose, supplier, items, total }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-black/90 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-2xl rounded-sm shadow-2xl overflow-hidden flex flex-col text-zinc-900 font-sans h-[90vh]">
        {/* Modal Header */}
        <div className="bg-zinc-100 p-4 border-b flex justify-between items-center">
          <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Pratinjau Dokumen PO</span>
          <button onClick={onClose} className="p-1 hover:bg-zinc-200 rounded-full transition-colors text-zinc-400 hover:text-red-500">
            <Icon name="X" className="w-5 h-5" />
          </button>
        </div>

        {/* Document Content */}
        <div className="flex-1 overflow-y-auto p-8 sm:p-12 custom-scrollbar bg-white">
          <div className="flex justify-between items-start mb-12">
            <div>
              <h1 className="text-2xl font-black tracking-tighter text-zinc-900 uppercase">Purchase <span className="text-emerald-600">Order</span></h1>
              <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mt-1">Ref: HSJ/PO/TEMP/{new Date().getTime().toString().slice(-6)}</p>
            </div>
            <div className="text-right">
              <h2 className="text-sm font-black uppercase tracking-tighter">Happy Sound Jakarta</h2>
              <p className="text-[9px] text-zinc-500 leading-tight uppercase tracking-wider">Audio & Event Terminal<br/>Jakarta, Indonesia</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 mb-12">
            <div>
              <h3 className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-2">Pemasok / Vendor</h3>
              <p className="text-sm font-bold text-zinc-900">{supplier || 'Belum Ditentukan'}</p>
            </div>
            <div className="text-right">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-2">Tanggal Terbit</h3>
              <p className="text-sm font-bold text-zinc-900">{new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
            </div>
          </div>

          <table className="w-full mb-12 text-left">
            <thead>
              <tr className="border-b-2 border-zinc-900 text-[10px] font-black uppercase tracking-widest">
                <th className="py-3">Item Deskripsi</th>
                <th className="py-3 text-center">Qty</th>
                <th className="py-3 text-right">Harga Satuan</th>
                <th className="py-3 text-right">Subtotal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {items.map((item, idx) => (
                <tr key={idx} className="text-xs">
                  <td className="py-4 font-medium">{item.itemName || '(Item Tanpa Nama)'}</td>
                  <td className="py-4 text-center font-mono">{item.quantity}</td>
                  <td className="py-4 text-right font-mono">Rp {item.price.toLocaleString('id-ID')}</td>
                  <td className="py-4 text-right font-bold font-mono">Rp {(item.quantity * item.price).toLocaleString('id-ID')}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="border-t-2 border-zinc-900 pt-6 flex justify-end">
             <div className="w-full max-w-xs space-y-2">
                <div className="flex justify-between items-center text-lg font-black uppercase tracking-tighter pt-2 border-t border-zinc-100">
                   <span>Total Akhir</span>
                   <span className="text-emerald-600 font-mono">Rp {total.toLocaleString('id-ID')}</span>
                </div>
             </div>
          </div>
        </div>

        {/* Modal Footer Action */}
        <div className="p-4 bg-zinc-50 border-t flex justify-end space-x-3">
           <button 
             onClick={() => window.print()}
             className="px-6 py-2 bg-emerald-600 text-white text-[10px] font-black uppercase tracking-widest rounded hover:bg-emerald-500 transition-all flex items-center"
           >
              <Icon name="Printer" className="w-4 h-4 mr-2" /> Print (PDF)
           </button>
           <button 
             onClick={() => alert('Fitur Pengiriman Email Sedang Disiapkan')}
             className="px-6 py-2 bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest rounded hover:bg-blue-500 transition-all flex items-center"
           >
              <Icon name="Mail" className="w-4 h-4 mr-2" /> E-Mail
           </button>
           <button onClick={onClose} className="px-6 py-2 bg-zinc-200 text-zinc-600 text-[10px] font-black uppercase tracking-widest rounded hover:bg-zinc-300 transition-all">
              Tutup
           </button>
        </div>
      </div>
    </div>
  );
};

// --- MAIN COMPONENT ---
const Pembelian: React.FC = () => {
  const [showForm, setShowForm] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const initialLineItems = [{ id: Date.now(), itemName: '', quantity: 1, price: 0 }];
  
  const [lineItems, setLineItems] = useState<LineItem[]>(initialLineItems);
  const [ID_Supplier, setID_Supplier] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const Total = useMemo(() => {
    return lineItems.reduce((acc, item) => acc + (item.quantity * item.price), 0);
  }, [lineItems]);

  const resetForm = () => {
    setID_Supplier('');
    setLineItems(initialLineItems);
    setIsEditing(false);
    setEditingId(null);
    setShowForm(false);
  }

  const handleSave = () => {
    const payload = {
      ID_Supplier,
      Total,
      items: lineItems
    };

    // @ts-ignore
    window.runGAS('savePurchaseOrder', payload).then(res => {
      if (res.success) {
        alert('PO Berhasil Disimpan: ' + res.id);
        resetForm();
      } else {
        alert('Gagal: ' + res.message);
      }
    });
  };

  const handleEdit = (id: string) => {
    const orderToEdit = dummyPurchaseOrders.find(po => po.id === id);
    if (orderToEdit) {
        setID_Supplier(orderToEdit.supplier);
        setLineItems(orderToEdit.lineItems);
        setEditingId(orderToEdit.id);
        setIsEditing(true);
        setShowForm(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };
  
  const handleAddItem = () => {
    setLineItems([...lineItems, { id: Date.now(), itemName: '', quantity: 1, price: 0 }]);
  };

  const handleRemoveItem = (id: number) => {
    setLineItems(lineItems.filter(item => item.id !== id));
  };
  
  const handleItemChange = (id: number, field: keyof Omit<LineItem, 'id'>, value: string | number) => {
    setLineItems(lineItems.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  return (
    <div className="space-y-4 animate-in fade-in duration-500">
      <PreviewPOModal 
        isOpen={isPreviewOpen} 
        onClose={() => setIsPreviewOpen(false)}
        supplier={ID_Supplier}
        items={lineItems}
        total={Total}
      />

      <div className="flex items-end justify-between border-b border-zinc-800 pb-2">
        <div>
          <h1 className="text-2xl font-black uppercase text-white tracking-widest leading-none">
              AKUISISI <span className="text-emerald-500">PEMBELIAN</span>
          </h1>
          <p className="text-[10px] font-mono text-zinc-500 mt-1 uppercase tracking-widest leading-none">
            {showForm ? 'Konfigurasi Pasokan Baru' : 'Database Pengadaan (20 Records)'}
          </p>
        </div>
        {!showForm && (
          <button 
            onClick={() => setShowForm(true)}
            className="flex items-center px-6 py-2 bg-gradient-to-r from-emerald-600 to-green-500 text-white rounded-xl font-black uppercase tracking-widest text-[10px] shadow-lg shadow-emerald-900/20 hover:scale-105 transition-all"
          >
            <Icon name="PlusCircle" className="w-4 h-4 mr-2" />
            Tambah Pembelian
          </button>
        )}
      </div>

      {showForm ? (
        <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl shadow-2xl relative overflow-hidden animate-in slide-in-from-top-4 duration-500">
          <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-emerald-600 to-green-500"></div>
          
          <div className="flex justify-between items-center mb-6">
            <button 
              onClick={resetForm}
              className="flex items-center text-[10px] font-black uppercase tracking-widest text-zinc-500 hover:text-emerald-400 transition-all group"
            >
              <Icon name="ChevronLeft" className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" />
              Kembali ke Arsip
            </button>
            <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-500 flex items-center bg-emerald-500/5 px-3 py-1 rounded-full border border-emerald-500/20">
                <Icon name="PlusCircle" className="w-4 h-4 mr-2" />
                {isEditing ? `Ubah #${editingId}` : 'Protokol Pembelian Baru'}
            </h2>
          </div>

          <form className="space-y-4">
            <div className="max-w-md space-y-1">
              <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500">Pemasok / Vendor Utama</label>
              <div className="relative">
                <input 
                    type="text" 
                    placeholder="Cari Penyedia Aset..."
                    value={ID_Supplier}
                    onChange={(e) => setID_Supplier(e.target.value)}
                    className="block w-full rounded-xl border-zinc-800 bg-zinc-950 text-zinc-100 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm p-3 pl-10 transition-all" />
                <Icon name="Truck" className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500 flex items-center">
                <div className="w-8 h-px bg-zinc-800 mr-3"></div>
                Manifes Pengadaan
              </h3>
              {lineItems.map((item) => (
                <div key={item.id} className="grid grid-cols-12 gap-2 items-center bg-zinc-950/50 p-2 rounded-xl border border-zinc-800 animate-in zoom-in-95 duration-200">
                  <div className="col-span-12 md:col-span-5">
                    <input
                      type="text"
                      placeholder="Deskripsi Komponen / Barang"
                      value={item.itemName}
                      onChange={(e) => handleItemChange(item.id, 'itemName', e.target.value)}
                      className="w-full rounded-lg border-zinc-800 bg-zinc-900 text-zinc-300 focus:border-emerald-500 focus:ring-emerald-500 text-sm p-2"
                    />
                  </div>
                  <div className="col-span-6 md:col-span-2">
                    <input 
                      type="number" 
                      placeholder="QTY" 
                      value={item.quantity}
                      onChange={(e) => handleItemChange(item.id, 'quantity', parseInt(e.target.value) || 0)}
                      className="w-full rounded-lg border-zinc-800 bg-zinc-900 text-zinc-300 focus:border-emerald-500 focus:ring-emerald-500 text-sm p-2" 
                    />
                  </div>
                  <div className="col-span-6 md:col-span-4">
                    <input
                        type="number"
                        placeholder="Tarif Unit"
                        value={item.price}
                        onChange={(e) => handleItemChange(item.id, 'price', parseInt(e.target.value) || 0)}
                        className="w-full rounded-lg border-zinc-800 bg-zinc-900 text-zinc-300 focus:border-emerald-500 focus:ring-emerald-500 text-sm p-2"
                    />
                  </div>
                  <div className="col-span-12 md:col-span-1 flex justify-center">
                    {lineItems.length > 1 && (
                      <button type="button" onClick={() => handleRemoveItem(item.id)} className="text-zinc-600 hover:text-red-500 transition-colors">
                        <Icon name="Trash2" className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
              <button type="button" onClick={handleAddItem} className="text-xs font-bold uppercase tracking-widest text-emerald-500 hover:text-emerald-400 flex items-center px-4 py-1.5 border border-emerald-500/20 rounded-lg hover:bg-emerald-500/10 transition-all">
                <Icon name="PlusCircle" className="w-4 h-4 mr-2" />
                Tambah Baris Data
              </button>
            </div>

            <div className="flex justify-end items-center pt-2 space-x-4">
              <button 
                type="button" 
                onClick={() => setIsPreviewOpen(true)}
                className="px-4 py-3 bg-zinc-800 border border-zinc-800 text-zinc-400 rounded-xl hover:text-white transition-all text-xs font-bold uppercase tracking-widest flex items-center"
              >
                  <Icon name="Printer" className="w-4 h-4 mr-2" />
                  PREVIEW PO
              </button>
              <button 
                type="button" 
                onClick={handleSave}
                className="px-8 py-3 bg-gradient-to-r from-emerald-600 to-green-500 rounded-xl text-white font-black uppercase tracking-tighter shadow-lg shadow-emerald-900/20 hover:scale-105 transition-all"
              >
                {isEditing ? 'PERBARUI PENGADAAN' : 'MULAI PEMBELIAN'}
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl shadow-xl overflow-hidden animate-in fade-in duration-500">
          <div className="p-4 bg-zinc-950/30 border-b border-zinc-800 flex justify-between items-center">
            <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500 flex items-center">
              <Icon name="Database" className="w-4 h-4 mr-2 text-emerald-500" />
              Arsip Akuisisi & Pengadaan
            </h2>
            <div className="text-[10px] font-mono text-zinc-600 uppercase">Protokol v1.0</div>
          </div>
          <div className="overflow-x-auto custom-scrollbar">
            <table className="min-w-full divide-y divide-zinc-800">
              <thead className="bg-zinc-950">
                <tr className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">
                  <th className="px-6 py-4 text-left">Nomor PO</th>
                  <th className="px-6 py-4 text-left">Pemasok</th>
                  <th className="px-6 py-4 text-left">Waktu Transaksi</th>
                  <th className="px-6 py-4 text-left">Total Finansial</th>
                  <th className="px-6 py-4 text-left">Status Logistik</th>
                  <th className="px-6 py-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {dummyPurchaseOrders.map((po) => (
                  <tr key={po.id} className="hover:bg-zinc-800/30 transition-colors group">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-mono font-bold text-emerald-400">{po.id}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-300 font-bold">{po.supplier}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-xs font-mono text-zinc-500">{po.date}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-black text-white">{po.total}</td>
                    <td className="px-6 py-4 whitespace-nowrap"><StatusBadge status={po.status} /></td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <button 
                        onClick={() => handleEdit(po.id)} 
                        className="text-zinc-500 hover:text-emerald-400 transition-all p-2 bg-zinc-950/50 rounded-lg border border-transparent hover:border-emerald-500/20"
                      >
                        <Icon name="Edit" className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Pembelian;
