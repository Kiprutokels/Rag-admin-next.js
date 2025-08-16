import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/database/prisma'
import { auth } from 'firebase-admin'

export async function POST(request: NextRequest) {
  try {
    const { name, adminEmail, firebaseUid } = await request.json()

    // Create organization
    const organization = await prisma.organization.create({
      data: {
        name,
        adminEmail,
        users: {
          create: {
            firebaseUid,
            email: adminEmail,
            role: 'ADMIN'
          }
        }
      },
      include: {
        users: true
      }
    })

    return NextResponse.json({
      data: organization,
      message: 'Organization created successfully'
    })

  } catch (error: any) {
    console.error('Error creating organization:', error)
    return NextResponse.json(
      { error: 'Failed to create organization' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const organizations = await prisma.organization.findMany({
      include: {
        users: true,
        collections: true,
        _count: {
          select: {
            collections: true,
            users: true
          }
        }
      }
    })

    return NextResponse.json({ data: organizations })

  } catch (error: any) {
    console.error('Error fetching organizations:', error)
    return NextResponse.json(
      { error: 'Failed to fetch organizations' },
      { status: 500 }
    )
  }
}
