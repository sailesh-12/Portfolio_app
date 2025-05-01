import React from 'react'
import { Briefcase,User,Code } from 'lucide-react'
const AboutMe = () => {
	return (
		<section id="#about" className='px-4 py-24 relative'>
			{" "}
			<div className='container mx-auto max-w-5xl'>
				<h2 className='text-3xl md:text-4xl font-bold mb-12 text-center'>
					About <span className='text-primary'>Me</span>
				</h2>

				<div className='grid grid-cols-1 md:grid-cols-2 items-center '>
					<div className=''>
						<h3 className='text-2xl font-bold '>Passionate Web developer & Tech Enthusiast</h3>
						<p className='text-muted-foreground mt-5'>
							I am currently pursuing my B.Tech in Cybersecurity, where I’ve been actively exploring the world of technology, software development, and digital security. My academic journey has equipped me with a strong foundation in both theoretical concepts and hands-on problem solving.
						</p>

						<p className='text-muted-foreground mt-5'>
							As a student, I've taken a keen interest in frontend development, constantly working on projects that blend creativity with code. From building responsive websites to exploring React and Tailwind CSS, I’ve enjoyed turning ideas into interactive web experiences.
						</p>
					</div>
					<div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
						<a href="#contact" className="cosmic-button">
							{" "}
							Get In Touch
						</a>

						<a
							href=""
							className="px-6  py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
						>
							Download CV
						</a>
					</div>
				</div>
				<div className="grid grid-cols-1 gap-6 mt-10">
					<div className="gradient-border p-6 card-hover">
						<div className="flex items-start gap-4">
							<div className="p-3 rounded-full bg-primary/10">
								<Code className="h-9 w-9 text-primary" />
							</div>
							<div className="text-left">
								<h4 className="font-semibold text-lg"> Web Development</h4>
								<p className="text-muted-foreground">
									Creating responsive websites and web applications with
									modern frameworks.
								</p>
							</div>
						</div>
					</div>
					<div className="gradient-border p-6 card-hover">
						<div className="flex items-start gap-4">
							<div className="p-3 rounded-full bg-primary/10">
								<User className="h-6 w-6 text-primary" />
							</div>
							<div className="text-left">
								<h4 className="font-semibold text-lg">UI/UX Design</h4>
								<p className="text-muted-foreground">
									Designing intuitive user interfaces and seamless user
									experiences.
								</p>
							</div>
						</div>
					</div>
					<div className="gradient-border p-6 card-hover">
						<div className="flex items-start gap-4">
							<div className="p-3 rounded-full bg-primary/10">
								<Briefcase className="h-6 w-6 text-primary" />
							</div>

							<div className="text-left">
								<h4 className="font-semibold text-lg">Project Management</h4>
								<p className="text-muted-foreground">
									Leading projects from conception to completion with agile
									methodologies.
								</p>
							</div>
						</div>
					</div>
				</div>


			</div>

		</section>
	)
}

export default AboutMe
