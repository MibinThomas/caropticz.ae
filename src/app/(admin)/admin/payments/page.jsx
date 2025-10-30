import PaymentOverview from '@/src/components/admin/payments/PaymentOverview'
import PaymentsStatus from '@/src/components/admin/payments/PaymentsStatus'
import SearchBar from '@/src/components/admin/payments/SearchBar'
import React from 'react'

function page() {
  return (
    <div>
        <SearchBar/>
        <PaymentOverview/>
        <PaymentsStatus/>
    </div>
  )
}

export default page