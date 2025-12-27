/**
 * API: Setup Satuan Ukur
 */
function getAllUOM() {
  return safeExec("getAllUOM", () => {
    return getRows("Master_Satuan");
  });
}

function saveUOM(payload) {
  return safeExec("saveUOM", () => {
    appendRow("Master_Satuan", payload);
    return true;
  });
}