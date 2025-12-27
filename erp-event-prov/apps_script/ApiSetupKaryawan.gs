/**
 * API: Setup Data Karyawan
 */
function getAllEmployees() {
  return safeExec("getAllEmployees", () => {
    return getRows("Master_Karyawan");
  });
}

function saveEmployee(payload) {
  return safeExec("saveEmployee", () => {
    const id = generateAutoId("Master_Karyawan", "EMP");
    const rowData = {
      ...payload,
      "ID_Karyawan": id,
      "Status": payload.Status || "Aktif"
    };
    appendRow("Master_Karyawan", rowData);
    return { id: id };
  });
}