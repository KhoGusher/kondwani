import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProjectGrid from "@/components/ProjectGrid";
import Contact from "@/components/Contact";

export default function Home() {
	return (
		<main className="min-h-screen">
			<Navbar />

			<div className="max-w-6xl mx-auto p-8 space-y-20">
				<Hero />

				<section id="about">
					<h2 className="text-2xl font-semibold mb-3">About</h2>

					<p className="max-w-3xl">
						I build digital platforms and data-driven systems across healthcare,
						finance, agriculture and infrastructure sectors. My work focuses on
						analytics platforms, AI tools and monitoring dashboards that improve
						decision-making and operational efficiency across organizations in
						Africa.
					</p>
				</section>

				<ProjectGrid />

				<Contact />
			</div>
		</main>
	);
}
