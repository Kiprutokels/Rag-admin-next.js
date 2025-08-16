import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/database/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const organizationId = searchParams.get('organizationId')

    if (!organizationId) {
      return NextResponse.json(
        { error: 'Organization ID is required' },
        { status: 400 }
      )
    }

    const collections = await prisma.collection.findMany({
      where: {
        organizationId
      },
      include: {
        documents: true,
        _count: {
          select: {
            documents: true
          }
        }
      }
    })

    return NextResponse.json({ data: collections })

  } catch (error: any) {
    console.error('Error fetching collections:', error)
    return NextResponse.json(
      { error: 'Failed to fetch collections' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const { name, key, description, organizationId, settings } = await request.json()

    // Generate URL for collection
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
    const url = `${baseUrl}/web/${key}`

    // Create ChromaDB collection ID (this should integrate with your backend)
    const chromaCollectionId = `${organizationId}_${key}`

    const collection = await prisma.collection.create({
      data: {
        name,
        key,
        description,
        url,
        chromaCollectionId,
        organizationId,
        settings
      }
    })

    // TODO: Call your backend API to create the actual ChromaDB collection
    // await apiClient.post('/backend/admin/collections', {
    //   key,
    //   name,
    //   description
    // })

    return NextResponse.json({
      data: collection,
      message: 'Collection created successfully'
    })

  } catch (error: any) {
    console.error('Error creating collection:', error)
    return NextResponse.json(
      { error: 'Failed to create collection' },
      { status: 500 }
    )
  }
}

