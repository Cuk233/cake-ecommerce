export interface Customer {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  displayName: string;
}

export interface AuthTokenData {
  accessToken: string;
  expiresAt: string;
}
