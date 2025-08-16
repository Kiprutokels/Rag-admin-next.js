import { useState, useEffect } from 'react'
import { apiClient } from '@/lib/api/client'

export function useApi<T>(url: string, options?: { 
  immediate?: boolean
  dependencies?: any[]
}) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(options?.immediate !== false)
  const [error, setError] = useState<string | null>(null)

  const execute = async () => {
    try {
      setLoading(true)
      setError(null)
      const result = await apiClient.get<T>(url)
      setData(result)
    } catch (err: any) {
      setError(err.message || 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (options?.immediate !== false) {
      execute()
    }
  }, options?.dependencies || [])

  return { data, loading, error, refetch: execute }
}
