
import React from 'react';

const dummyKaryawan = [
  { nama: 'Andi Wijaya', gajiPokok: 'Rp 8.000.000', status: 'Aktif' },
  { nama: 'Bunga Citra', gajiPokok: 'Rp 12.500.000', status: 'Aktif' },
  { nama: 'Charlie Darmawan', gajiPokok: 'Rp 6.500.000', status: 'Aktif' },
  { nama: 'Dewi Lestari', gajiPokok: 'Rp 9.200.000', status: 'Non-Aktif' },
  { nama: 'Eko Prasetyo', gajiPokok: 'Rp 7.800.000', status: 'Aktif' },
];

const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
  const baseClasses = 'px-2 inline-flex text-xs leading-5 font-semibold rounded-full';
  let colorClasses = '';
  switch (status) {
    case 'Aktif': colorClasses = 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'; break;
    case 'Non-Aktif': colorClasses = 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'; break;
    default: colorClasses = 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
  }
  return <span className={`${baseClasses} ${colorClasses}`}>{status}</span>;
};

const Sdm: React.FC = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Penggajian Karyawan</h1>
      
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Daftar Karyawan</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Nama Karyawan</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Gaji Pokok</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {dummyKaryawan.map((karyawan, index) => (
                <tr key={index}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{karyawan.nama}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">{karyawan.gajiPokok}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <StatusBadge status={karyawan.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Sdm;
