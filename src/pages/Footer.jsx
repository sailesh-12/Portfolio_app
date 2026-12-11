import React from 'react'

const Footer = () => {
  return (
	<footer className="border-t border-border/60 bg-background/80">
	  <div className="container mx-auto flex flex-col items-center justify-between gap-3 px-4 py-6 text-sm sm:flex-row">
		<span className="font-semibold tracking-tight text-foreground">
		  Sailesh<span className="text-primary">.co</span>
		</span>
		<p className="text-muted-foreground">
		  &copy; {new Date().getFullYear()} Sailesh.co. All rights reserved.
		</p>
	  </div>
	</footer>
  )
}

export default Footer
