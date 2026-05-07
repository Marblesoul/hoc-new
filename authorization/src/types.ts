export type Role = string;

export interface CurrentUser {
  roles: Role[];
}

export interface AuthorizationProps {
  currentUser?: CurrentUser | null;
}
