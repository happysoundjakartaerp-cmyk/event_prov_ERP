/**
 * API: Setup Data Pelanggan
 */
function getAllCustomers() {
  return safeExec("getAllCustomers", () => {
    return getRows("Master_Pelanggan");
  });
}

function saveCustomer(payload) {
  return safeExec("saveCustomer", () => {
    const id = generateAutoId("Master_Pelanggan", "CUST");
    const rowData = {
      ...payload,
      "ID_Pelanggan": id
    };
    appendRow("Master_Pelanggan", rowData);
    return { id: id };
  });
}