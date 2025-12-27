/**
 * API: Transaksi (Deal)
 */
function getTransactions() {
  return safeExec("getTransactions", () => {
    return getRows("Data_Transaksi");
  });
}

function confirmQuotationToDeal(payload) {
  return safeExec("confirmQuotationToDeal", () => {
    const idTx = generateAutoId("Data_Transaksi", "TX");
    const rowData = {
      ...payload,
      "ID_Transaksi": idTx,
      "Status_Pembayaran": "UNPAID"
    };
    appendRow("Data_Transaksi", rowData);
    updateStatus("Data_Penawaran", payload.Ref_Penawaran, "DEAL");
    return { id: idTx };
  });
}