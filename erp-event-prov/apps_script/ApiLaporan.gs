/**
 * API: Laporan Keuangan
 */
function getLaporanTransaksi() {
  return safeExec("getLaporanTransaksi", () => {
    return getRows("Data_Transaksi");
  });
}