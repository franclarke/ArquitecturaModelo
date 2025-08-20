// Client Layer (View)
// /app/memberships/components/MembershipsClient.tsx
'use client'

import { useState, useOptimistic } from 'react'

interface Membership {
  id: string
  name: string
  price: number
  // ...
}

export function MembershipsClient({ memberships }: { memberships: Membership[] }) {
  const [selectedMembership, setSelectedMembership] = useState<string | null>(null)
  const [optimisticSelection, setOptimisticSelection] = useOptimistic(
    selectedMembership,
    (current, newSelection: string) => newSelection
  )

  const handleSelectMembership = async (membershipId: string) => {
    // Actualización optimista inmediata
    setOptimisticSelection(membershipId)
    
    try {
      // Lógica de selección...
      setSelectedMembership(membershipId)
    } catch (error) {
      // Revertir estado optimista si hay error
      console.error('Error al seleccionar membresía')
    }
  }

  return (
    <div className="grid gap-4">
      {memberships.map((membership) => (
        <MembershipCard 
          key={membership.id}
          membership={membership}
          isSelected={optimisticSelection === membership.id}
          onSelect={handleSelectMembership}
        />
      ))}
    </div>
  )
}