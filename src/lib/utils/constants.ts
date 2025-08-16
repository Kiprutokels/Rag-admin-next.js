export const SUPPORTED_FILE_TYPES = [
  '.pdf',
  '.docx', 
  '.txt',
  '.md',
  '.csv',
  '.xlsx',
  '.pptx'
] as const

export const FILE_TYPE_ICONS = {
  pdf: '📄',
  docx: '📝', 
  txt: '📋',
  md: '📖',
  csv: '📊',
  xlsx: '📊',
  pptx: '📽️'
} as const

export const USER_ROLES = {
  SUPER_ADMIN: 'Super Admin',
  ADMIN: 'Administrator', 
  VIEWER: 'Viewer'
} as const

export const SYSTEM_STATUS = {
  HEALTHY: 'healthy',
  WARNING: 'warning', 
  ERROR: 'error'
} as const

export const DEFAULT_PAGINATION = {
  page: 1,
  limit: 20
} as const
