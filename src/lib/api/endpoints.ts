// API endpoint constants
export const API_ENDPOINTS = {
  // Authentication
  AUTH: '/api/auth',
  
  // Organizations
  ORGANIZATIONS: '/api/organizations',
  ORGANIZATION_BY_ID: (id: string) => `/api/organizations/${id}`,
  
  // Collections  
  COLLECTIONS: '/api/collections',
  COLLECTION_BY_ID: (id: string) => `/api/collections/${id}`,
  
  // Documents
  DOCUMENTS: '/api/documents', 
  DOCUMENT_BY_ID: (id: string) => `/api/documents/${id}`,
  
  // Backend API (your existing backend)
  BACKEND: {
    STATS: '/backend/admin/stats',
    ANALYTICS: '/backend/admin/analytics',
    HEALTH: '/backend/admin/health',
    SETTINGS: '/backend/admin/settings',
    TEST_QUERY: '/backend/admin/test-query',
    COLLECTIONS: '/backend/admin/collections',
    DOCUMENTS: '/backend/documents',
    UPLOAD: (collectionType: string) => `/backend/documents/upload/${collectionType}`,
  }
} as const
