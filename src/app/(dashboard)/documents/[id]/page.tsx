'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Download, Edit, Trash2, Eye } from 'lucide-react'
import Link from 'next/link'
import { apiClient } from '@/lib/api/client'
import { formatDate, formatBytes } from '@/lib/utils/formatters'

interface Document {
  id: string
  filename: string
  originalName: string
  fileType: string
  fileSize: number
  chunksCount: number
  tags: string[]
  uploadedAt: Date
  metadata: any
  collection: {
    id: string
    name: string
    key: string
  }
  chunks: Array<{
    id: string
    content: string
    chunkIndex: number
  }>
}

export default function DocumentDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [document, setDocument] = useState<Document | null>(null)
  const [loading, setLoading] = useState(true)

  const loadDocument = async () => {
    try {
      setLoading(true)
      const response = await apiClient.get(`/documents/${params.id}`)
      setDocument(response.data)
    } catch (error) {
      console.error('Error loading document:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (params.id) {
      loadDocument()
    }
  }, [params.id])

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-muted rounded w-64 mb-4" />
          <div className="h-64 bg-muted rounded" />
        </div>
      </div>
    )
  }

  if (!document) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-semibold mb-2">Document not found</h2>
        <Button asChild>
          <Link href="/documents">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Documents
          </Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm" asChild>
            <Link href="/documents">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Link>
          </Button>
          <h1 className="text-3xl font-bold">{document.originalName}</h1>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Download
          </Button>
          <Button variant="outline">
            <Edit className="h-4 w-4 mr-2" />
            Edit
          </Button>
          <Button variant="destructive">
            <Trash2 className="h-4 w-4 mr-2" />
            Delete
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Document Info */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Document Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">Collection</label>
                <div className="mt-1">
                  <Badge variant="outline">{document.collection.name}</Badge>
                </div>
              </div>
              
              <div>
                <label className="text-sm font-medium text-muted-foreground">File Type</label>
                <div className="mt-1">
                  <Badge variant="secondary">{document.fileType.toUpperCase()}</Badge>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-muted-foreground">File Size</label>
                <div className="mt-1 text-sm">{formatBytes(document.fileSize)}</div>
              </div>

              <div>
                <label className="text-sm font-medium text-muted-foreground">Chunks</label>
                <div className="mt-1 text-sm">{document.chunksCount}</div>
              </div>

              <div>
                <label className="text-sm font-medium text-muted-foreground">Uploaded</label>
                <div className="mt-1 text-sm">{formatDate(document.uploadedAt)}</div>
              </div>

              {document.tags.length > 0 && (
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Tags</label>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {document.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Document Chunks */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Document Chunks ({document.chunks.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {document.chunks.map((chunk) => (
                  <div key={chunk.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline" className="text-xs">
                        Chunk {chunk.chunkIndex + 1}
                      </Badge>
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-3">
                      {chunk.content}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
