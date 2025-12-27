/**
 * API: Sistem & Keamanan
 */
function clearAllDatabases() {
  return safeExec("clearAllDatabases", () => {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    ss.getSheets().forEach(sheet => {
      if (sheet.getLastRow() > 1) sheet.deleteRows(2, sheet.getLastRow() - 1);
    });
    return "System Wiped Successfully.";
  });
}

function getSystemEnvironment() {
  return safeExec("getSystemEnvironment", () => {
    return {
      appName: "Happy Sound ERP",
      version: "1.3.2-CleanConsolidated",
      serverTime: getTimestamp(),
      isProduction: true
    };
  });
}