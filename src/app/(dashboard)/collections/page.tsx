'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Plus, Settings, Eye, Trash2, ExternalLink } from 'lucide-react'
import Link from 'next/link'
import { apiClient } from '@/lib/api/client'
import { useAuth } from '@/lib/auth/auth-context'
import { formatDate, formatBytes } from '@/lib/utils/formatters'

interface Collection {
  id: string
  name: string
  key: string
  url?: string
  description?: string
  documentsCount: number
  totalSize: number
  createdAt: Date
}

export default function CollectionsPage() {
  const { organization } = useAuth()
  const [collections, setCollections] = useState<Collection[]>([])
  const [loading, setLoading] = useState(true)

  const loadCollections = async () => {
    try {
      setLoading(true)
      const response = await apiClient.get(`/collections?organizationId=${organization?.id}`)
      setCollections(response.data)
    } catch (error) {
      console.error('Error loading collections:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (organization?.id) {
      loadCollections()
    }
  }, [organization?.id])

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Collections</h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-48 bg-muted animate-pulse rounded-lg" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Collections</h1>
        <Button asChild>
          <Link href="/collections/new">
            <Plus className="h-4 w-4 mr-2" />
            Create Collection
          </Link>
        </Button>
      </div>

      {collections.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <div className="text-muted-foreground mb-4">
              <div className="text-4xl mb-4">📚</div>
              <h3 className="text-lg font-medium mb-2">No collections yet</h3>
              <p>Create your first collection to organize your documents</p>
            </div>
            <Button asChild>
              <Link href="/collections/new">
                <Plus className="h-4 w-4 mr-2" />
                Create Collection
              </Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {collections.map((collection) => (
            <Card key={collection.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-lg">{collection.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">/{collection.key}</p>
                  </div>
                  <Badge variant="secondary">
                    {collection.documentsCount} docs
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                {collection.description && (
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {collection.description}
                  </p>
                )}
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Size:</span>
                    <span>{formatBytes(collection.totalSize)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Created:</span>
                    <span>{formatDate(collection.createdAt)}</span>
                  </div>
                  {collection.url && (
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">URL:</span>
                      <a 
                        href={collection.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-primary hover:underline flex items-center"
                      >
                        <ExternalLink className="h-3 w-3 mr-1" />
                        View
                      </a>
                    </div>
                  )}
                </div>

                <div className="flex space-x-2">
                  <Button size="sm" variant="outline" asChild>
                    <Link href={`/collections/${collection.id}`}>
                      <Eye className="h-3 w-3 mr-1" />
                      View
                    </Link>
                  </Button>
                  <Button size="sm" variant="outline" asChild>
                    <Link href={`/collections/${collection.id}/edit`}>
                      <Settings className="h-3 w-3 mr-1" />
                      Edit
                    </Link>
                  </Button>
                  <Button size="sm" variant="outline">
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
