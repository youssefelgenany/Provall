export interface LoginRequest {
  identifier: string;
  password: string;
  /** Mirrors identifier so legacy API binding still works. */
  email?: string;
}
