import { z } from 'zod'

export const collectionSchema = z.object({
  name: z.string().min(2, 'Collection name must be at least 2 characters'),
  key: z.string()
    .min(2, 'Key must be at least 2 characters')
    .regex(/^[a-z0-9_]+$/, 'Key must contain only lowercase letters, numbers, and underscores'),
  description: z.string().optional(),
  settings: z.object({
    webAccess: z.boolean().default(false),
    mobileAccess: z.boolean().default(false), 
    adminAccess: z.boolean().default(true)
  }).optional()
})

export const documentUploadSchema = z.object({
  file: z.any().refine((file) => file instanceof File, 'File is required'),
  collectionId: z.string().min(1, 'Collection is required'),
  tags: z.array(z.string()).optional()
})

export const organizationSchema = z.object({
  name: z.string().min(2, 'Organization name must be at least 2 characters'),
  domain: z.string().optional(),
  adminEmail: z.string().email('Valid email is required')
})

export type CollectionFormData = z.infer<typeof collectionSchema>
export type DocumentUploadData = z.infer<typeof documentUploadSchema>
export type OrganizationFormData = z.infer<typeof organizationSchema>
