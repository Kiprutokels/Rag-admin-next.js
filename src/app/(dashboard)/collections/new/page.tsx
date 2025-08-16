'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Switch } from '@/components/ui/switch'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { apiClient } from '@/lib/api/client'
import { useAuth } from '@/lib/auth/auth-context'
import { collectionSchema, type CollectionFormData } from '@/lib/utils/validators'
import { toast } from 'react-hot-toast'
import React from 'react'

export default function NewCollectionPage() {
  const router = useRouter()
  const { organization } = useAuth()
  const [loading, setLoading] = useState(false)

  const form = useForm<CollectionFormData>({
    resolver: zodResolver(collectionSchema),
    defaultValues: {
      name: '',
      key: '',
      description: '',
      settings: {
        webAccess: false,
        mobileAccess: false,
        adminAccess: true
      }
    }
  })

  // Auto-generate key from name
  const watchName = form.watch('name')
  const generateKey = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '')
      .replace(/\s+/g, '_')
      .substring(0, 50)
  }

  // Update key when name changes
  React.useEffect(() => {
    if (watchName) {
      const key = generateKey(watchName)
      form.setValue('key', key)
    }
  }, [watchName, form])

  const onSubmit = async (data: CollectionFormData) => {
    try {
      setLoading(true)
      
      await apiClient.post('/collections', {
        ...data,
        organizationId: organization?.id
      })

      toast.success('Collection created successfully!')
      router.push('/collections')
    } catch (error: any) {
      console.error('Error creating collection:', error)
      toast.error(error.response?.data?.error || 'Failed to create collection')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Button variant="outline" size="sm" asChild>
          <Link href="/collections">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Link>
        </Button>
        <h1 className="text-3xl font-bold">Create Collection</h1>
      </div>

      <div className="max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle>Collection Details</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Collection Name</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="HR Documents"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        A descriptive name for your collection
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="key"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Collection Key</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="hr_documents"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        URL-safe identifier (lowercase, numbers, underscores only)
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Human resources policies and procedures"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        Optional description of what this collection contains
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="space-y-4">
                  <div className="font-medium">Access Control</div>
                  
                  <FormField
                    control={form.control}
                    name="settings.webAccess"
                    render={({ field }) => (
                      <FormItem className="flex items-center justify-between">
                        <div>
                          <FormLabel>Web Access</FormLabel>
                          <FormDescription>
                            Allow web application to access this collection
                          </FormDescription>
                        </div>
                        <FormControl>
                          <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="settings.mobileAccess"
                    render={({ field }) => (
                      <FormItem className="flex items-center justify-between">
                        <div>
                          <FormLabel>Mobile Access</FormLabel>
                          <FormDescription>
                            Allow mobile application to access this collection
                          </FormDescription>
                        </div>
                        <FormControl>
                          <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="settings.adminAccess"
                    render={({ field }) => (
                      <FormItem className="flex items-center justify-between">
                        <div>
                          <FormLabel>Admin Access</FormLabel>
                          <FormDescription>
                            Allow admin panel to access this collection
                          </FormDescription>
                        </div>
                        <FormControl>
                          <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            disabled
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="flex justify-end space-x-4">
                  <Button variant="outline" asChild>
                    <Link href="/collections">Cancel</Link>
                  </Button>
                  <Button type="submit" disabled={loading}>
                    {loading ? 'Creating...' : 'Create Collection'}
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
