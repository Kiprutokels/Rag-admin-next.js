export interface Document {
  id: string;
  filename: string;
  originalName: string;
  fileType: string;
  fileSize: number;
  chunksCount: number;
  metadata?: any;
  tags: string[];
  collectionId: string;
  uploadedAt: Date;
  collection?: Collection;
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
  documentsCount?: number;
  totalSize?: number;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface SystemHealth {
  status: 'healthy' | 'warning' | 'error';
  services: {
    embedding: ServiceStatus;
    vectorDb: ServiceStatus;
    chatService: ServiceStatus;
  };
  system: SystemInfo;
}

export interface ServiceStatus {
  status: 'healthy' | 'warning' | 'error';
  provider?: string;
  model?: string;
  collections?: any;
}

export interface SystemInfo {
  uptime: number;
  memory: {
    used: number;
    total: number;
    external: number;
  };
  nodeVersion: string;
  environment: string;
}
