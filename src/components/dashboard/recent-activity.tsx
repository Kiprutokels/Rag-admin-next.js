'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { FileText, Upload, Trash2 } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

interface Activity {
  id: string
  type: 'upload' | 'delete' | 'create'
  description: string
  timestamp: Date
  metadata?: {
    filename?: string
    collectionName?: string
    fileType?: string
    fileSize?: number
  }
}

interface RecentActivityProps {
  activities: Activity[]
}

export function RecentActivity({ activities }: RecentActivityProps) {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'upload':
        return Upload
      case 'delete':
        return Trash2
      default:
        return FileText
    }
  }

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'upload':
        return 'text-green-600'
      case 'delete':
        return 'text-red-600'
      default:
        return 'text-blue-600'
    }
  }

  if (activities.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            No recent activity
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => {
            const Icon = getActivityIcon(activity.type)
            return (
              <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                <div className={`p-2 rounded-full bg-muted ${getActivityColor(activity.type)}`}>
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{activity.description}</p>
                  {activity.metadata && (
                    <div className="flex items-center space-x-2 mt-1">
                      {activity.metadata.collectionName && (
                        <Badge variant="outline" className="text-xs">
                          {activity.metadata.collectionName}
                        </Badge>
                      )}
                      {activity.metadata.fileType && (
                        <Badge variant="secondary" className="text-xs">
                          {activity.metadata.fileType.toUpperCase()}
                        </Badge>
                      )}
                    </div>
                  )}
                  <p className="text-xs text-muted-foreground mt-1">
                    {formatDistanceToNow(activity.timestamp, { addSuffix: true })}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
