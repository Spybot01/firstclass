import React from 'react'
import Link from 'next/link'
const notfound = () => {
  return (
    <>
        <div>Page not found</div>
<Link href='/'>Return Home</Link>
  </>
  )
}

export default notfound