'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronRight, Home } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

export function Breadcrumb() {
  const pathname = usePathname()
  const segments = pathname.split('/').filter(Boolean)

  const breadcrumbs = [
    { name: 'Home', href: '/dashboard', icon: Home }
  ]

  // Add segments
  segments.forEach((segment, index) => {
    const href = '/' + segments.slice(0, index + 1).join('/')
    const name = segment.charAt(0).toUpperCase() + segment.slice(1)
    breadcrumbs.push({
      name, href,
      icon: undefined
    })
  })

  return (
    <nav className="flex items-center space-x-1 text-sm text-muted-foreground">
      {breadcrumbs.map((breadcrumb, index) => (
        <div key={breadcrumb.href} className="flex items-center space-x-1">
          {index > 0 && <ChevronRight className="h-4 w-4" />}
          <Link
            href={breadcrumb.href}
            className={cn(
              "flex items-center space-x-1 hover:text-foreground",
              index === breadcrumbs.length - 1 && "text-foreground font-medium"
            )}
          >
            {breadcrumb.icon && <breadcrumb.icon className="h-4 w-4" />}
            <span>{breadcrumb.name}</span>
          </Link>
        </div>
      ))}
    </nav>
  )
}
