import ViewAllBlogs from '@/src/components/blog/all-blogs/ViewAllBlogs'
import LatestBlog from '@/src/components/blog/latest/LatestBlog'
import Banner from '@/src/components/contact/Banner'
import React from 'react'

function page() {
  return (
    <div>
      <Banner 
      title={'Blogs'}
      src={'/assets/images/banners/banner4.webp'}
      path={'/blog'}
       />
      <LatestBlog/>
      <ViewAllBlogs/>
    </div>
  )
}

export default page