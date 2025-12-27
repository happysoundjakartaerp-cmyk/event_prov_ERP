/**
 * API: Setup Daftar Akun
 */
function getAllAccounts() {
  return safeExec("getAllAccounts", () => {
    return getRows("Master_Akun");
  });
}

function saveAccount(payload) {
  return safeExec("saveAccount", () => {
    appendRow("Master_Akun", payload);
    return true;
  });
}