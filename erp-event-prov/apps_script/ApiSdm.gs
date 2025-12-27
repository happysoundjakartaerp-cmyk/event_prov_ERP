/**
 * API: Sumber Daya Manusia
 */
function getPayrollHistory() {
  return safeExec("getPayrollHistory", () => {
    return [];
  });
}