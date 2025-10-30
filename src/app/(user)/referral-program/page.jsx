//src/app/referral-program/page.jsx
'use client'
import Partners from '@/src/components/referral-program/Partners'
import ReferralProgramHero from '@/src/components/referral-program/ReferralProgramHero'
import ReferralSteps from '@/src/components/referral-program/ReferralSteps'
import TryForeFree from '@/src/components/referral-program/TryForeFree'
import { usePathname } from 'next/navigation'
import React from 'react'

function page() {

  return (
    <>
    <ReferralProgramHero/>
    <Partners/>
    <ReferralSteps/>
    <TryForeFree/>
   
    </>
  )
}

export default page
