'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Settings, Upload, ExternalLink } from 'lucide-react'
import Link from 'next/link'
import { apiClient } from '@/lib/api/client'
import { formatDate, formatBytes } from '@/lib/utils/formatters'

export default function CollectionDetailPage() {
  const params = useParams()
  const [collection, setCollection] = useState<any>(null)
  const [documents, setDocuments] = useState([])
  const [loading, setLoading] = useState(true)

  const loadCollection = async () => {
    try {
      setLoading(true)
      const [collectionRes, documentsRes] = await Promise.all([
        apiClient.get(`/collections/${params.id}`),
        apiClient.get(`/documents?collectionId=${params.id}`)
      ])
      setCollection(collectionRes.data)
      setDocuments(documentsRes.data)
    } catch (error) {
      console.error('Error loading collection:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (params.id) {
      loadCollection()
    }
  }, [params.id])

  if (loading || !collection) {
    return <div className="animate-pulse">Loading...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm" asChild>
            <Link href="/collections">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Link>
          </Button>
          <h1 className="text-3xl font-bold">{collection.name}</h1>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Upload className="h-4 w-4 mr-2" />
            Upload Document
          </Button>
          <Button variant="outline" asChild>
            <Link href={`/collections/${collection.id}/edit`}>
              <Settings className="h-4 w-4 mr-2" />
              Edit
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Key</label>
              <div className="mt-1 font-mono text-sm">/{collection.key}</div>
            </div>
            
            {collection.url && (
              <div>
                <label className="text-sm font-medium text-muted-foreground">URL</label>
                <div className="mt-1">
                  <a 
                    href={collection.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline flex items-center text-sm"
                  >
                    <ExternalLink className="h-3 w-3 mr-1" />
                    View Live
                  </a>
                </div>
              </div>
            )}

            <div>
              <label className="text-sm font-medium text-muted-foreground">Documents</label>
              <div className="mt-1 text-2xl font-bold">{documents.length}</div>
            </div>

            <div>
              <label className="text-sm font-medium text-muted-foreground">Created</label>
              <div className="mt-1 text-sm">{formatDate(collection.createdAt)}</div>
            </div>

            {collection.description && (
              <div>
                <label className="text-sm font-medium text-muted-foreground">Description</label>
                <div className="mt-1 text-sm">{collection.description}</div>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <CardTitle>Documents</CardTitle>
            </CardHeader>
            <CardContent>
              {documents.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  No documents in this collection yet
                </div>
              ) : (
                <div className="space-y-4">
                  {documents.map((doc: any) => (
                    <div key={doc.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <div className="font-medium">{doc.originalName}</div>
                        <div className="text-sm text-muted-foreground">
                          {formatBytes(doc.fileSize)} • {doc.chunksCount} chunks
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant="secondary">{doc.fileType.toUpperCase()}</Badge>
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/documents/${doc.id}`}>View</Link>
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
