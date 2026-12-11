import React from 'react'
import { Briefcase,User,Code,Download } from 'lucide-react'
const AboutMe = () => {
	return (
		<section id="about" className='px-4 py-24 relative'>
			{" "}
			<div className='container mx-auto max-w-5xl'>
				<h2 className='text-3xl md:text-4xl font-bold mb-12 text-center'>
					About <span className='text-primary'>Me</span>
				</h2>

				<div className='grid grid-cols-1 md:grid-cols-2 items-center '>
					<div className=''>
						<h3 className='text-2xl font-bold '>Software Developer focused on scalable systems</h3>
						<p className='text-muted-foreground mt-5'>
							I am currently pursuing my B.Tech in Cybersecurity, where I’ve been building a strong foundation in computer science fundamentals, problem solving, and software engineering. I like designing reliable systems, writing efficient algorithms, and turning ambiguous ideas into practical solutions.
						</p>

						<p className='text-muted-foreground mt-5'>
							My work spans frontend development, server-side programming, automation, and real-time quality monitoring. I enjoy using LLMs and AI coding tools to prototype faster, improve iteration speed, and deliver software services and applications with real ownership.
						</p>
					</div>
					<div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
						<a href="#projects" className="cosmic-button">
							{" "}
							View Projects
						</a>

						<a
							href="/projects/sample_reference_resume.pdf"
							download
							className="flex items-center justify-center gap-2 rounded-full border border-primary px-6 py-2 text-primary transition-colors duration-300 hover:bg-primary/10"
						>
							<Download size={16} aria-hidden="true" />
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
								<h4 className="font-semibold text-lg">Scalable Web Development</h4>
								<p className="text-muted-foreground">
									Building responsive, reliable web applications with modern frameworks, clean architecture, and performance in mind.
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
								<h4 className="font-semibold text-lg">Problem Solving & Ownership</h4>
								<p className="text-muted-foreground">
									Breaking down ambiguous problems, collaborating with stakeholders, and shipping solutions end-to-end with a high-iteration mindset.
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
								<h4 className="font-semibold text-lg">Automation & Quality Monitoring</h4>
								<p className="text-muted-foreground">
									Building automation frameworks, real-time monitoring, and reliable feedback loops to improve system quality continuously.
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
