'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Play, RefreshCw } from 'lucide-react'
import { apiClient } from '@/lib/api/client'
import { toast } from 'react-hot-toast'

export default function TestPage() {
  const [query, setQuery] = useState('')
  const [collections, setCollections] = useState(['shared'])
  const [maxResults, setMaxResults] = useState(5)
  const [strictMode, setStrictMode] = useState(true)
  const [results, setResults] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const runTest = async () => {
    if (!query.trim()) {
      toast.error('Please enter a test query')
      return
    }

    try {
      setLoading(true)
      const response = await apiClient.post('/backend/admin/test-query', {
        query,
        collections,
        maxResults,
        strictMode
      })
      setResults(response)
      toast.success('Test completed successfully!')
    } catch (error: any) {
      console.error('Test error:', error)
      toast.error('Test failed: ' + (error.response?.data?.error || error.message))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Query Testing</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Test Input */}
        <Card>
          <CardHeader>
            <CardTitle>Test Configuration</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="query">Test Query</Label>
              <textarea
                id="query"
                className="w-full h-32 px-3 py-2 border border-input rounded-md resize-none"
                placeholder="Enter your test query here..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Collections to Search</Label>
                <div className="flex flex-wrap gap-2">
                  {['web', 'mobile', 'shared'].map((collection) => (
                    <Button
                      key={collection}
                      variant={collections.includes(collection) ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => {
                        setCollections(prev => 
                          prev.includes(collection)
                            ? prev.filter(c => c !== collection)
                            : [...prev, collection]
                        )
                      }}
                    >
                      {collection}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Max Results</Label>
                <Select value={maxResults.toString()} onValueChange={(v) => setMaxResults(parseInt(v))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="3">3</SelectItem>
                    <SelectItem value="5">5</SelectItem>
                    <SelectItem value="10">10</SelectItem>
                    <SelectItem value="20">20</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label>Strict Mode</Label>
                  <p className="text-sm text-muted-foreground">Only return document-based responses</p>
                </div>
                <Switch
                  checked={strictMode}
                  onCheckedChange={setStrictMode}
                />
              </div>
            </div>

            <Button 
              onClick={runTest} 
              disabled={loading || !query.trim()}
              className="w-full"
            >
              {loading ? (
                <>
                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                  Running Test...
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 mr-2" />
                  Run Test
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Test Results */}
        <Card>
          <CardHeader>
            <CardTitle>Test Results</CardTitle>
          </CardHeader>
          <CardContent>
            {!results ? (
              <div className="text-center py-8 text-muted-foreground">
                Run a test query to see results here
              </div>
            ) : (
              <div className="space-y-4">
                {/* Summary */}
                <div className="p-4 bg-muted rounded-lg">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium">Query:</span>
                      <p className="text-muted-foreground">{results.query}</p>
                    </div>
                    <div>
                      <span className="font-medium">Results:</span>
                      <p className="text-muted-foreground">{results.results?.length || 0}</p>
                    </div>
                    <div>
                      <span className="font-medium">Collections:</span>
                      <p className="text-muted-foreground">{results.searchedCollections?.join(', ')}</p>
                    </div>
                    <div>
                      <span className="font-medium">Avg. Similarity:</span>
                      <p className="text-muted-foreground">
                        {results.metadata?.avgSimilarity ? 
                          `${(results.metadata.avgSimilarity * 100).toFixed(1)}%` : 
                          'N/A'
                        }
                      </p>
                    </div>
                  </div>
                </div>

                {/* Results List */}
                {results.results?.length > 0 ? (
                  <div className="space-y-3">
                    {results.results.map((result: any, index: number) => (
                      <div key={index} className="border rounded-lg p-3">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <Badge variant="outline" className="text-xs">
                              {result.filename}
                            </Badge>
                            <Badge variant="secondary" className="text-xs">
                              {result.type?.toUpperCase()}
                            </Badge>
                          </div>
                          <div className="text-sm font-medium text-green-600">
                            {(result.similarity * 100).toFixed(1)}%
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-3">
                          {result.content}
                        </p>
                        {result.tags?.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-2">
                            {result.tags.map((tag: string) => (
                              <Badge key={tag} variant="outline" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    No results found for this query
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
