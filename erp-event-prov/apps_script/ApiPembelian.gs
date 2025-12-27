/**
 * API: Pembelian / Pengadaan
 */
function getAllPurchaseOrders() {
  return safeExec("getAllPurchaseOrders", () => {
    return getRows("Data_Pembelian");
  });
}

/**
 * Menyimpan Purchase Order baru
 */
function savePurchaseOrder(payload) {
  return safeExec("savePurchaseOrder", () => {
    const id = generateAutoId("Data_Pembelian", "PO");
    const rowData = {
      ...payload,
      "ID_PO": id,
      "Tanggal": getTimestamp(),
      "Status": "ORDERED",
      "JSON_Items": JSON.stringify(payload.items)
    };
    delete rowData.items;
    appendRow("Data_Pembelian", rowData);
    return { id: id };
  });
}