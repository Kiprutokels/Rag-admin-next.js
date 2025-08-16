'use client'

import { AuthContextProvider } from '@/lib/auth/auth-context'
import { ThemeProvider } from '@/components/ui/theme-provider'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <AuthContextProvider>
        {children}
      </AuthContextProvider>
    </ThemeProvider>
  )
}
