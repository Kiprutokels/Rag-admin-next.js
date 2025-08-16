'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { onAuthStateChanged, signInWithEmailAndPassword, signOut as firebaseSignOut, createUserWithEmailAndPassword } from 'firebase/auth'
import { auth } from './firebase'
import { User, Organization, AuthContextType } from '@/types/auth'
import { apiClient } from '@/lib/api/client'

import { useRouter } from 'next/navigation'

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthContextProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [organization, setOrganization] = useState<Organization | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          // Get user data from your database
          const userData = await apiClient.get(`/users/firebase/${firebaseUser.uid}`) as { data: User }
          setUser(userData.data)
          
          // Get organization data
          const orgData = await apiClient.get(`/organizations/${userData.data.organizationId}`) as { data: Organization }
          setOrganization(orgData.data)
        } catch (error) {
          console.error('Error fetching user data:', error)
          setUser(null)
          setOrganization(null)
        }
      } else {
        setUser(null)
        setOrganization(null)
      }
      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  const signIn = async (email: string, password: string) => {
    setLoading(true)
    try {
      await signInWithEmailAndPassword(auth, email, password)
      router.push('/dashboard') 
    } catch (error) {
      setLoading(false)
      throw error
    }
  }

  const signUp = async (email: string, password: string, organizationName: string) => {
    setLoading(true)
    try {
      const { user: firebaseUser } = await createUserWithEmailAndPassword(auth, email, password)
      
      // Create organization and user in your database
      await apiClient.post('/organizations', {
        name: organizationName,
        adminEmail: email,
        firebaseUid: firebaseUser.uid
      })
    } catch (error) {
      setLoading(false)
      throw error
    }
  }

  const signOut = async () => {
    await firebaseSignOut(auth)
    setUser(null)
    setOrganization(null)
  }

  const switchOrganization = async (orgId: string) => {
    const orgData = await apiClient.get(`/organizations/${orgId}`) as { data: Organization }
    setOrganization(orgData.data)
  }

  const value = {
    user,
    organization,
    loading,
    signIn,
    signUp,
    signOut,
    switchOrganization
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthContextProvider')
  }
  return context
}
