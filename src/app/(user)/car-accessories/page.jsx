import Banner from '@/src/components/contact/Banner'
import AccessoriesList from '@/src/components/accessories/CarAccessoriesList'
import React from 'react'

function Accessories() {
  return (
    <>
        <Banner title={"Car Accessories"}
        src={'/assets/images/banners/banner5.webp'}
        path={'/car-accessories'}
         />
        
        <AccessoriesList/>
    </>
  )
}

export default Accessories