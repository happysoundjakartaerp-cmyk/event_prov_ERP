/**
 * API: Progress Pelaksanaan
 */
function reportFieldProgress(payload) {
  return safeExec("reportFieldProgress", () => {
    const id = generateAutoId("Data_Progress", "PRG");
    payload.ID_Progress = id;
    payload.Tanggal_Jam = getTimestamp();
    appendRow("Data_Progress", payload);
    return { id: id };
  });
}