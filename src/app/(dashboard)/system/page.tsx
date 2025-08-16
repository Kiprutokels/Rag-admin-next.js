'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { RefreshCw, Activity, Database, Brain, MessageCircle, Server } from 'lucide-react'
import { apiClient } from '@/lib/api/client'
import { formatUptime } from '@/lib/utils/formatters'

export default function SystemPage() {
  const [health, setHealth] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  const loadSystemHealth = async () => {
    try {
      setLoading(true)
      const response = await apiClient.get('/backend/admin/health')
      setHealth(response)
    } catch (error) {
      console.error('Error loading system health:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadSystemHealth()
    // Refresh every 30 seconds
    const interval = setInterval(loadSystemHealth, 30000)
    return () => clearInterval(interval)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'bg-green-100 text-green-800 border-green-200'
      case 'warning': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'error': return 'bg-red-100 text-red-800 border-red-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy': return '🟢'
      case 'warning': return '🟡'
      case 'error': return '🔴'
      default: return '⚪'
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">System Health</h1>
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
        <h1 className="text-3xl font-bold">System Health</h1>
        <div className="flex items-center space-x-4">
          {health && (
            <Badge className={getStatusColor(health.status)}>
              <Activity className="h-3 w-3 mr-1" />
              {getStatusIcon(health.status)} {health.status.toUpperCase()}
            </Badge>
          )}
          <Button onClick={loadSystemHealth} disabled={loading}>
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </div>

      {health && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Embedding Service */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2">
                  <Brain className="h-5 w-5" />
                  <span>Embedding Service</span>
                </CardTitle>
                <Badge className={getStatusColor(health.services?.embedding?.status || 'error')}>
                  {health.services?.embedding?.status || 'unknown'}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Provider:</span>
                <span>{health.services?.embedding?.provider || 'N/A'}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Model:</span>
                <span className="font-mono text-xs">{health.services?.embedding?.model || 'N/A'}</span>
              </div>
            </CardContent>
          </Card>

          {/* Vector Database */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2">
                  <Database className="h-5 w-5" />
                  <span>Vector Database</span>
                </CardTitle>
                <Badge className={getStatusColor(health.services?.vectorDb?.status || 'error')}>
                  {health.services?.vectorDb?.status || 'unknown'}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              {health.services?.vectorDb?.collections && 
                Object.entries(health.services.vectorDb.collections).map(([name, info]: [string, any]) => (
                  <div key={name} className="flex justify-between text-sm">
                    <span className="text-muted-foreground capitalize">{name}:</span>
                    <span>{info.documentCount} docs ({info.status})</span>
                  </div>
                ))
              }
            </CardContent>
          </Card>

          {/* Chat Service */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2">
                  <MessageCircle className="h-5 w-5" />
                  <span>Chat Service</span>
                </CardTitle>
                <Badge className={getStatusColor(health.services?.chatService?.status || 'error')}>
                  {health.services?.chatService?.status || 'unknown'}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Provider:</span>
                <span>{health.services?.chatService?.provider || 'N/A'}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Model:</span>
                <span className="font-mono text-xs">{health.services?.chatService?.model || 'N/A'}</span>
              </div>
            </CardContent>
          </Card>

          {/* System Resources */}
          <Card className="md:col-span-2 lg:col-span-3">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Server className="h-5 w-5" />
                <span>System Resources</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold">{formatUptime(health.system?.uptime || 0)}</div>
                  <div className="text-xs text-muted-foreground">Uptime</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">
                    {Math.round((health.system?.memory?.used || 0) / 1024 / 1024)}MB
                  </div>
                  <div className="text-xs text-muted-foreground">Memory Used</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">
                    {Math.round((health.system?.memory?.total || 0) / 1024 / 1024)}MB
                  </div>
                  <div className="text-xs text-muted-foreground">Memory Total</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">{health.system?.nodeVersion || 'N/A'}</div>
                  <div className="text-xs text-muted-foreground">Node Version</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold capitalize">{health.system?.environment || 'N/A'}</div>
                  <div className="text-xs text-muted-foreground">Environment</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">
                    {health.status === 'healthy' ? '✅' : health.status === 'warning' ? '⚠️' : '❌'}
                  </div>
                  <div className="text-xs text-muted-foreground">Overall Status</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
