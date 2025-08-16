'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils/cn'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/lib/auth/auth-context'
import {
  LayoutDashboard,
  BarChart3,
  FileText,
  Database,
  Settings,
  TestTube,
  Activity,
  ChevronLeft,
  ChevronRight,
  Brain,
  LogOut
} from 'lucide-react'

const navigation = [
  {
    name: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
    current: false,
  },
  {
    name: 'Analytics',
    href: '/analytics',
    icon: BarChart3,
    current: false,
  },
  {
    name: 'Documents',
    href: '/documents',
    icon: FileText,
    current: false,
  },
  {
    name: 'Collections',
    href: '/collections',
    icon: Database,
    current: false,
  },
  {
    name: 'Test Query',
    href: '/test',
    icon: TestTube,
    current: false,
  },
  {
    name: 'System Health',
    href: '/system',
    icon: Activity,
    current: false,
  },
  {
    name: 'Settings',
    href: '/settings',
    icon: Settings,
    current: false,
  },
]

interface SidebarProps {
  collapsed?: boolean
  onCollapseToggle?: () => void
}

export function Sidebar({ collapsed = false, onCollapseToggle }: SidebarProps) {
  const pathname = usePathname()
  const { user, organization, signOut } = useAuth()

  return (
    <div className={cn(
      "flex flex-col h-screen bg-card border-r transition-all duration-300",
      collapsed ? "w-16" : "w-64"
    )}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        {!collapsed && (
          <div className="flex items-center space-x-2">
            <Brain className="h-6 w-6 text-primary" />
            <span className="font-semibold text-lg">RAG Admin</span>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={onCollapseToggle}
          className="ml-auto"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      {/* Organization Info */}
      {!collapsed && organization && (
        <div className="p-4 border-b">
          <div className="text-sm font-medium">{organization.name}</div>
          <div className="text-xs text-muted-foreground">{user?.email}</div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted",
                collapsed && "justify-center"
              )}
            >
              <item.icon className="h-5 w-5" />
              {!collapsed && <span>{item.name}</span>}
            </Link>
          )
        })}
      </nav>

      {/* User Actions */}
      <div className="p-4 border-t">
        <Button
          variant="ghost"
          size={collapsed ? "icon" : "default"}
          onClick={() => signOut()}
          className="w-full"
        >
          <LogOut className="h-4 w-4" />
          {!collapsed && <span className="ml-2">Sign Out</span>}
        </Button>
      </div>
    </div>
  )
}
