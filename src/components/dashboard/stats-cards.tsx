'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { FileText, Database, HardDrive, Clock, TrendingUp, TrendingDown } from 'lucide-react'

interface StatsCardsProps {
  stats: {
    totalDocuments: number
    totalCollections: number
    totalSize: number
    uptime: number
    documentChange?: number
    collectionChange?: number
    sizeChange?: number
  }
}

export function StatsCards({ stats }: StatsCardsProps) {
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
    
    if (days > 0) return `${days}d ${hours}h`
    if (hours > 0) return `${hours}h ${minutes}m`
    return `${minutes}m`
  }

  const statsData = [
    {
      title: 'Total Documents',
      value: stats.totalDocuments.toLocaleString(),
      icon: FileText,
      change: stats.documentChange || 0,
      color: 'text-blue-600'
    },
    {
      title: 'Collections',
      value: stats.totalCollections.toString(),
      icon: Database,
      change: stats.collectionChange || 0,
      color: 'text-green-600'
    },
    {
      title: 'Storage Used',
      value: formatBytes(stats.totalSize),
      icon: HardDrive,
      change: stats.sizeChange || 0,
      color: 'text-purple-600'
    },
    {
      title: 'System Uptime',
      value: formatUptime(stats.uptime),
      icon: Clock,
      change: 0,
      color: 'text-orange-600'
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statsData.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            {stat.change !== 0 && (
              <div className="flex items-center text-xs text-muted-foreground">
                {stat.change > 0 ? (
                  <TrendingUp className="mr-1 h-3 w-3 text-green-600" />
                ) : (
                  <TrendingDown className="mr-1 h-3 w-3 text-red-600" />
                )}
                <span className={stat.change > 0 ? 'text-green-600' : 'text-red-600'}>
                  {stat.change > 0 ? '+' : ''}{stat.change}%
                </span>
                <span className="ml-1">from last month</span>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
