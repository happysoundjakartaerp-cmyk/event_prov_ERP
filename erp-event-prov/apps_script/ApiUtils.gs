/**
 * API: Utilities & Helpers
 */
function generateAutoId(sheetName, prefix) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(sheetName);
  if (!sheet) return prefix + "/TEMP/" + Date.now();
  const lastRow = sheet.getLastRow();
  const year = new Date().getFullYear();
  return "HSJ/" + prefix + "/" + year + "/" + ("000" + lastRow).slice(-3);
}

function getTimestamp() {
  return Utilities.formatDate(new Date(), "GMT+7", "yyyy-MM-dd HH:mm:ss");
}