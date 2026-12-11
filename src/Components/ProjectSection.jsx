import React from 'react'
import { Github } from 'lucide-react'
const projects = [
	{
		id: 1,
		title: "CapitalSense",
		subtitle: "AI Cash Flow Intelligence Platform",
		description:
			"End-to-end fintech backend for ingesting multi-source financial documents, scoring cash-flow decisions, and returning explainable outputs.",
		image: "/projects/project2.png",
		tags: ["Flutter", "FastAPI", "PostgreSQL", "OCR", "n8n"],
		githubUrl: "https://github.com/sasvat007/capital-sense",
	},
	{
		id: 2,
		title: "Resume Analyzer",
		subtitle: "RAG-based Matching Service",
		description:
			"FastAPI service for semantic resume-to-job matching with retrieval, scoring, and LLM-driven skill-gap suggestions.",
		image: "/projects/project1.png",
		tags: ["FastAPI", "Python", "RAG", "Embeddings", "LLM APIs"],
		githubUrl: "https://github.com/sailesh-12/ai-resume-analyzer",
	},
	{
		id: 3,
		title: "Financial Risk Analysis Platform",
		subtitle: "Predictive Risk Modeling",
		description:
			"Risk analysis pipeline with XGBoost feature engineering and Neo4j-backed graph relationships for deeper financial pattern discovery.",
		image: "/projects/project3.png",
		tags: ["Python", "XGBoost", "Neo4j"],
		githubUrl: "https://github.com/sailesh-12/gdg_open_build",
	}
]

const ProjectSection = () => {
	return (
		<section id="projects" className='py-24 px-4 relative'>
			<div className='container mx-auto max-w-5xl'>
				<h2 className='text-3xl md:text-4xl font-bold mb-4 text-center'>
					{" "}
					Featured <span className='text-primary'>Projects</span>
				</h2>

				<p className='text-center text-muted-foreground  mb-12 max-w-2xl mx-auto'>
					Here are projects that reflect SDE-focused work: scalable systems, efficient algorithms, server-side engineering, actionable insights, and reliable software delivery with a strong ownership mindset.
				</p>

				<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
					{projects.map((project, key) => (
						<div
							key={key}
							className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
						>
							<div className="h-48 overflow-hidden">
								<img
									src={project.image}
									alt={project.title}
									className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
								/>
							</div>

							<div className="p-6">
								<div className="flex flex-wrap  gap-2 mb-4">
									{project.tags.map((tag) => (
										<span
											key={tag}
											className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground"
										>
											{tag}
										</span>
									))}
								</div>

								<h3 className="text-xl font-semibold mb-1">{project.title}</h3>
								<p className="text-sm text-primary font-medium mb-3">
									{project.subtitle}
								</p>
								<p className="text-muted-foreground text-sm mb-4">
									{project.description}
								</p>
								<div className="flex justify-between items-center">
									<a
										href={project.githubUrl}
										target="_blank"
										rel="noreferrer"
										aria-label={`Open ${project.title} on GitHub`}
										className="inline-flex items-center gap-2 text-foreground/80 hover:text-primary transition-colors duration-300"
									>
										<Github size={20} />
										<span className="text-sm font-medium">GitHub</span>
									</a>
								</div>
							</div>
						</div>
					))}

				</div>
			</div>
		</section>
	)
}

export default ProjectSection
