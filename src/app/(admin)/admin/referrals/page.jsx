import ReferralOverview from '@/src/components/admin/referrals/ReferralOverview'
import ReferralProgramManagement from '@/src/components/admin/referrals/ReferralProgramManagement'
import React from 'react'

function page() {
  return (
    <div>
        <ReferralOverview/>
        <ReferralProgramManagement/>
    </div>
  )
}

export default page