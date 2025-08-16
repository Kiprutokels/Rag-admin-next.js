'use client'

import { useState, useEffect } from 'react'
import { StatsCards } from '@/components/dashboard/stats-cards'
import { CollectionOverview } from '@/components/dashboard/collection-overview'
import { RecentActivity } from '@/components/dashboard/recent-activity'
import { SystemInfo } from '@/components/dashboard/system-info'
import { Button } from '@/components/ui/button'
import { RefreshCw } from 'lucide-react'
import { apiClient } from '@/lib/api/client'
import { toast } from 'react-hot-toast'

export default function DashboardPage() {
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    totalDocuments: 0,
    totalCollections: 0,
    totalSize: 0,
    uptime: 0
  })
  const [collections, setCollections] = useState<any[]>([])
  const [activities, setActivities] = useState<any[]>([])
  const [systemInfo, setSystemInfo] = useState({
    uptime: 0,
    memoryUsage: { used: 0, total: 0, external: 0 },
    nodeVersion: '',
    environment: '',
    embeddingModel: '',
    collections: []
  })
  const [healthStatus, setHealthStatus] = useState<'healthy' | 'warning' | 'error'>('healthy')

  const loadDashboardData = async () => {
    try {
      setLoading(true)
      
      // Load stats from your backend API
      const [statsResRaw, collectionsResRaw, activitiesResRaw, healthResRaw] = await Promise.all([
        apiClient.get('/admin/stats'),
        apiClient.get('/collections'),
        apiClient.get('/activities/recent'),
        apiClient.get('/admin/health')
      ])

      // Type assertions for API responses
      const statsRes = statsResRaw as {
        summary?: { totalDocuments?: number; totalSize?: number };
        systemInfo?: { uptime?: number; memoryUsage?: any; nodeVersion?: string; environment?: string; embeddingModel?: string; collections?: any[] };
      };
      const collectionsRes = collectionsResRaw as { data?: any[] };
      const activitiesRes = activitiesResRaw as { data?: any[] };
      const healthRes = healthResRaw as { status?: 'healthy' | 'warning' | 'error' };

      setStats({
        totalDocuments: statsRes.summary?.totalDocuments || 0,
        totalCollections: collectionsRes.data?.length || 0,
        totalSize: statsRes.summary?.totalSize || 0,
        uptime: statsRes.systemInfo?.uptime || 0
      })
      
      setCollections(collectionsRes.data || [])
      setActivities(activitiesRes.data || [])
      setSystemInfo(statsRes.systemInfo || systemInfo)
      setHealthStatus(healthRes.status || 'healthy')
      
    } catch (error: any) {
      console.error('Error loading dashboard data:', error)
      toast.error('Failed to load dashboard data')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadDashboardData()
  }, [])

  const handleCreateCollection = () => {
    // Open create collection modal or navigate to create page
    window.location.href = '/collections/new'
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <Button disabled>
            <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
            Loading...
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-32 bg-muted animate-pulse rounded-lg" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <Button onClick={loadDashboardData}>
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh
        </Button>
      </div>

      {/* Stats Cards */}
      <StatsCards stats={stats} />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Collections Overview */}
        <div className="lg:col-span-2">
          <CollectionOverview 
            collections={collections} 
            onCreateCollection={handleCreateCollection}
          />
        </div>
        
        {/* Recent Activity */}
        <RecentActivity activities={activities} />
        
        {/* System Info */}
        <SystemInfo 
          systemInfo={systemInfo} 
          healthStatus={healthStatus}
          onRefresh={loadDashboardData}
        />
      </div>
    </div>
  )
}
