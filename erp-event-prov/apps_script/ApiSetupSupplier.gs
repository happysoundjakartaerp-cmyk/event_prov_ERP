/**
 * API: Setup Data Supplier
 */
function getAllSuppliers() {
  return safeExec("getAllSuppliers", () => {
    return getRows("Master_Supplier");
  });
}

function saveSupplier(payload) {
  return safeExec("saveSupplier", () => {
    const id = generateAutoId("Master_Supplier", "SUP");
    const rowData = {
      ...payload,
      "ID_Supplier": id
    };
    appendRow("Master_Supplier", rowData);
    return { id: id };
  });
}