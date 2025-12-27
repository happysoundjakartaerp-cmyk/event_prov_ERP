/**
 * API: Setup Identitas Perusahaan
 */
function getCompanyProfile() {
  return safeExec("getCompanyProfile", () => {
    const rows = getRows("Master_Perusahaan");
    if (rows.length > 0) return rows[0];
    return {
      ID: "HSJ-IDENT",
      Nama_Perusahaan: "",
      NPWP: "",
      Alamat_Lengkap: "",
      Email_Kontak: "",
      Nomor_Telepon: "",
      Logo_Url: ""
    };
  });
}

function saveCompanyProfile(payload) {
  return safeExec("saveCompanyProfile", () => {
    const existing = getRows("Master_Perusahaan");
    const id = "HSJ-IDENT";
    payload.ID = id;
    if (existing.length > 0) {
      updateRow("Master_Perusahaan", id, payload);
    } else {
      appendRow("Master_Perusahaan", payload);
    }
    return true;
  });
}