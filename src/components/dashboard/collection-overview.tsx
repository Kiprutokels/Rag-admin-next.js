'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Plus, Eye, Settings } from 'lucide-react'
import Link from 'next/link'

interface Collection {
  id: string
  name: string
  key: string
  documentsCount: number
  totalSize: number
  url?: string
  createdAt: Date
}

interface CollectionOverviewProps {
  collections: Collection[]
  onCreateCollection: () => void
}

export function CollectionOverview({ collections, onCreateCollection }: CollectionOverviewProps) {
  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 B'
    const k = 1024
    const sizes = ['B', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  if (collections.length === 0) {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Collections</CardTitle>
            <Button onClick={onCreateCollection}>
              <Plus className="h-4 w-4 mr-2" />
              Create Collection
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <div className="text-muted-foreground mb-4">No collections yet</div>
            <Button onClick={onCreateCollection}>
              <Plus className="h-4 w-4 mr-2" />
              Create your first collection
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Collections Overview</CardTitle>
          <Button onClick={onCreateCollection}>
            <Plus className="h-4 w-4 mr-2" />
            Create Collection
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {collections.map((collection) => (
            <div
              key={collection.id}
              className="border rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold">{collection.name}</h3>
                  <p className="text-sm text-muted-foreground">/{collection.key}</p>
                </div>
                <Badge variant="secondary">
                  {collection.documentsCount} docs
                </Badge>
              </div>
              
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Size:</span>
                  <span>{formatBytes(collection.totalSize)}</span>
                </div>
                {collection.url && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">URL:</span>
                    <span className="truncate ml-2 font-mono text-xs">
                      {collection.url}
                    </span>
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
                    Manage
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
