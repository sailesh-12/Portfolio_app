import React from 'react'
import ThemeTOGGLE from '../Components/ThemeTOGGLE.jsx'
import StarBackground from '../Components/StarBackground.jsx'
import Navbar from '../Components/Navbar.jsx'
import HeroSection from '../Components/HeroSection.jsx'
import AboutMe from '../Components/AboutMe.jsx'
import Skills from '../Components/Skills.jsx'
import ProjectSection from '../Components/ProjectSection.jsx'
import Contact from '../Components/Contact.jsx'
import Footer from './Footer.jsx'
const Home = () => {
  return (
	<div className='min-h-screen bg-background text-foreground overflow-x-hidden '>
		{/* theme toggle */}

		<ThemeTOGGLE/>

		{/* BACKGROUND EFFECTS */}
		<StarBackground />

		{/* Navbar */}
		
		<Navbar/>

		{/* Main content */}

		<main>
			<HeroSection/>
			<AboutMe/>
			<Skills/>
			<ProjectSection/>
			<Contact/>
		</main>


		{/* Footer */}
		<Footer/>
	</div>
  )
}

export default Home
