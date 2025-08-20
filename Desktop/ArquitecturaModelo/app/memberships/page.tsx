// Page Entry Point
// /app/memberships/page.tsx
import { Suspense } from 'react'
import MembershipsDataAccess from './components/DataAccess'
import { MembershipsSkeleton } from './components/MembershipsSkeleton'

export default function MembershipsPage() {
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-8">Membresías CineClub</h1>
      
      <Suspense fallback={<MembershipsSkeleton />}>
        <MembershipsDataAccess />
      </Suspense>
    </div>
  )
}