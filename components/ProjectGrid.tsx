import { projects } from "@/data/projects";

export default function ProjectGrid() {
	return (
		<section id="projects">
			<h2 className="text-2xl font-semibold mb-6">Projects</h2>

			<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
				{projects.map((project, i) => (
					<div
						key={i}
						className="border rounded-xl p-6 hover:shadow-xl hover:-translate-y-1 transition bg-white dark:bg-zinc-900"
					>
						<h3 className="font-semibold mb-2">{project.title}</h3>

						<p className="text-sm text-gray-600 dark:text-gray-400">
							{project.desc}
						</p>
					</div>
				))}
			</div>
		</section>
	);
}
