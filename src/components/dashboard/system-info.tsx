'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Activity, RefreshCw } from 'lucide-react'

interface SystemInfoProps {
  systemInfo: {
    uptime: number
    memoryUsage: {
      used: number
      total: number
      external: number
    }
    nodeVersion: string
    environment: string
    embeddingModel: string
    collections: string[]
  }
  healthStatus: 'healthy' | 'warning' | 'error'
  onRefresh: () => void
}

export function SystemInfo({ systemInfo, healthStatus, onRefresh }: SystemInfoProps) {
  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 B'
    const k = 1024
    const sizes = ['B', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const formatUptime = (seconds: number) => {
    const days = Math.floor(seconds / 86400)
    const hours = Math.floor((seconds % 86400) / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    
    if (days > 0) return `${days}d ${hours}h ${minutes}m`
    if (hours > 0) return `${hours}h ${minutes}m`
    return `${minutes}m`
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy':
        return 'bg-green-100 text-green-800'
      case 'warning':
        return 'bg-yellow-100 text-yellow-800'
      case 'error':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>System Information</CardTitle>
          <div className="flex items-center space-x-2">
            <Badge className={getStatusColor(healthStatus)}>
              <Activity className="h-3 w-3 mr-1" />
              {healthStatus}
            </Badge>
            <Button variant="outline" size="sm" onClick={onRefresh}>
              <RefreshCw className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Uptime:</span>
              <span className="text-sm font-medium">{formatUptime(systemInfo.uptime)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Memory Usage:</span>
              <span className="text-sm font-medium">
                {formatBytes(systemInfo.memoryUsage.used)} / {formatBytes(systemInfo.memoryUsage.total)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Node Version:</span>
              <span className="text-sm font-medium">{systemInfo.nodeVersion}</span>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Environment:</span>
              <Badge variant={systemInfo.environment === 'production' ? 'default' : 'secondary'}>
                {systemInfo.environment}
              </Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Embedding Model:</span>
              <span className="text-sm font-medium font-mono">{systemInfo.embeddingModel}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Collections:</span>
              <span className="text-sm font-medium">{systemInfo.collections.length}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
