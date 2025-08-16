export interface User {
  id: string;
  firebaseUid: string;
  email: string;
  displayName?: string;
  role: UserRole;
  organizationId: string;
  organization?: Organization;
  lastLoginAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Organization {
  id: string;
  name: string;
  adminEmail: string;
  domain?: string;
  settings?: any;
  createdAt: Date;
  updatedAt: Date;
  collections?: Collection[];
  users?: User[];
}

export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  VIEWER = 'VIEWER'
}

export interface AuthContextType {
  user: User | null;
  organization: Organization | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, organizationName: string) => Promise<void>;
  signOut: () => Promise<void>;
  switchOrganization: (orgId: string) => Promise<void>;
}

export interface Collection {
  id: string;
  name: string;
  key: string;
  chromaCollectionId: string;
  url?: string;
  description?: string;
  settings?: any;
  organizationId: string;
  createdAt: Date;
  updatedAt: Date;
}
