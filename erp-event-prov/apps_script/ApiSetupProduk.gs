/**
 * API: Setup Data Produk
 */
function getAllProducts() {
  return safeExec("getAllProducts", () => {
    return getRows("Master_Produk");
  });
}

function saveProduct(data) {
  return safeExec("saveProduct", () => {
    return appendRow("Master_Produk", data);
  });
}