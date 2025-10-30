import Banner from '@/src/components/contact/Banner'
import ServicesList from '@/src/components/services/services-list/ServicesList'
import React from 'react'

function Services() {
  return (
    <>
        <Banner title={"Services"}
        src={'/assets/images/banners/banner5.webp'}
        path={'/services'}
         />
        
        <ServicesList/>
    </>
  )
}

export default Services