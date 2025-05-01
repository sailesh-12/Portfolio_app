import React from 'react'

const Footer = () => {
  return (
	<div>
	  <footer>
		<p className='text-primary text-muted-foreground p-10 gap-2'>{" "} &copy ; {new Date().getFullYear()} Sailesh.co All rights reserved</p>
	  </footer>
	</div>
  )
}

export default Footer
