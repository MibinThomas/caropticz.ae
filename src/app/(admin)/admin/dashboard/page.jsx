import BookingOverView from '@/src/components/admin/dashboard/BookingOverView'
import PaymentStatus from '@/src/components/admin/dashboard/PaymentStatus'
import TopBar from '@/src/components/admin/dashboard/TopBar'
import React from 'react'

function page() {
  return (
    <div>
      <TopBar/>
      <BookingOverView/>
      <PaymentStatus/>
    </div>
  )
}

export default page