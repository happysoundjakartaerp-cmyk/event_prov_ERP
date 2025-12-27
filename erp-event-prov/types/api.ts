
/**
 * Rationale: Memastikan kontrak data yang konsisten antara GAS dan React.
 */
export interface ApiResult<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  id?: string; // Untuk respon yang mengembalikan ID baru
}

export interface ApiError {
  message: string;
  code?: string;
}
