
import React, { useState } from 'react';
import Icon from '../components/ui/Icon';

type Tab = 'Identitas Perusahaan' | 'Daftar Akun' | 'Manajemen Pengguna' | 'Setup Produk' | 'Manajemen Data';

// Dummy data for tables
const dummyAccounts = [
  { no: '101', name: 'Kas', category: 'Aset Lancar' },
  { no: '102', name: 'Piutang Usaha', category: 'Aset Lancar' },
  { no: '201', name: 'Utang Usaha', category: 'Kewajiban' },
  { no: '401', name: 'Pendapatan Jasa', category: 'Pendapatan' },
];

const dummyUsers = [
  { name: 'Admin Utama', email: 'admin@example.com', role: 'Administrator' },
  { name: 'Budi Staf', email: 'budi@example.com', role: 'Staf Penjualan' },
  { name: 'Citra Keuangan', email: 'citra@example.com', role: 'Staf Keuangan' },
];

const dummyItems = [
    { code: 'J-001', name: 'Jasa Konsultasi Strategis', type: 'Jasa', price: 'Rp 8.750.000' },
    { code: 'J-002', name: 'Jasa Desain Grafis', type: 'Jasa', price: 'Rp 2.500.000' },
    { code: 'B-001', name: 'Electric Guitar PRS Custom 24', type: 'Jual', price: 'Rp 12.500.000' },
    { code: 'B-001', name: 'Electric Bass Guitar Warwick', type: 'Jual', price: 'Rp 12.500.000' },
    { code: 'S-001', name: 'Sewa Proyektor & Layar', type: 'Sewa', price: 'Rp 2.200.000' },
    { code: 'S-002', name: 'Sewa Sound System', type: 'Sewa', price: 'Rp 3.600.000' },
];

const TabContent: React.FC<{ activeTab: Tab }> = ({ activeTab }) => {
  if (activeTab === 'Identitas Perusahaan') {
    return (
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Identitas Perusahaan</h2>
        <form className="space-y-4">
          <div>
            <label htmlFor="companyName" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Nama Perusahaan</label>
            <input type="text" id="companyName" className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" />
          </div>
          <div>
            <label htmlFor="address" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Alamat</label>
            <textarea id="address" rows={3} className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"></textarea>
          </div>
          <div>
            <button type="button" className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              Unggah Logo
            </button>
          </div>
        </form>
      </div>
    );
  }

  if (activeTab === 'Daftar Akun') {
    return (
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Daftar Akun</h2>
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">No. Akun</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Nama Akun</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Kategori</th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
            {dummyAccounts.map((acc) => (
              <tr key={acc.no}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{acc.no}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{acc.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{acc.category}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (activeTab === 'Manajemen Pengguna') {
    return (
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Manajemen Pengguna</h2>
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Nama</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Email</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Peran</th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
            {dummyUsers.map((user) => (
              <tr key={user.email}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{user.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{user.email}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{user.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (activeTab === 'Setup Produk') {
    return (
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Setup Produk</h2>
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Id Produk </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Nama Barang/Jasa</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Divisi</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Harga Dasar</th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
            {dummyItems.map((item) => (
              <tr key={item.code}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{item.code}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{item.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{item.type}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">{item.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  
  if (activeTab === 'Manajemen Data') {
    return (
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Manajemen Data</h2>
        <div className="space-y-4">
            <p className="text-sm text-gray-600 dark:text-gray-400">Gunakan tombol di bawah ini untuk mengimpor atau mengekspor data aplikasi Anda dalam format CSV.</p>
            <div className="flex items-center space-x-3">
                 <button type="button" className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                    <Icon name="Upload" className="w-5 h-5 mr-2 -ml-1" />
                    Impor Data (CSV)
                </button>
                 <button type="button" className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                    <Icon name="Download" className="w-5 h-5 mr-2 -ml-1" />
                    Ekspor Data (CSV)
                </button>
            </div>
        </div>
      </div>
    );
  }


  return null;
};

const Pengaturan: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('Identitas Perusahaan');
  const tabs: Tab[] = ['Identitas Perusahaan', 'Daftar Akun', 'Manajemen Pengguna', 'Setup Produk', 'Manajemen Data'];

  return (
    <div>
      <div className="mb-6 border-b border-gray-200 dark:border-gray-700">
        <nav className="-mb-px flex space-x-6" aria-label="Tabs">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`${
                activeTab === tab
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      <TabContent activeTab={activeTab} />
    </div>
  );
};

export default Pengaturan;
