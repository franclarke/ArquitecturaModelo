// Data Access Layer (Service)
// /app/memberships/components/DataAccess.tsx
import { MembershipsClient } from './MembershipsClient'

async function fetchMemberships() {
  const response = await fetch('/api/memberships', {
    cache: 'no-store' // Para datos frescos
  })
  
  if (!response.ok) {
    throw new Error('Error al cargar membresías')
  }
  
  return response.json()
}

export default async function MembershipsDataAccess() {
  try {
    const data = await fetchMemberships()
    return <MembershipsClient memberships={data.memberships} />
  } catch (error) {
    return <div>Error al cargar membresías</div>
  }
}