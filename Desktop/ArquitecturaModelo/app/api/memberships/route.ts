// API Layer (Controller + Routes)
// /app/api/memberships/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const memberships = await prisma.membershipTier.findMany({
      orderBy: { priority: 'asc' }
    })
    
    return NextResponse.json({
      success: true,
      memberships
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Error al obtener membresías' },
      { status: 500 }
    )
  }
}