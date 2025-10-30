import Description from '@/src/components/product/Description'
import ProductDetails from '@/src/components/product/ProductDetails'
import RelatedProducts from '@/src/components/product/RelatedProducts'
import React from 'react'

function Page() {
  return (
    <div >
        <ProductDetails/>
        <Description/>
        <RelatedProducts/>
    </div>
  )
}

export default Page