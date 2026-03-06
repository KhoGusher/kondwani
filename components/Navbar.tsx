export default function Navbar() {
	return (
		<nav className="sticky top-0 backdrop-blur bg-white/70 dark:bg-black/70 border-b">
			<div className="max-w-6xl mx-auto flex justify-between items-center p-4">
				<p className="font-semibold">Kondwani Nantchito</p>

				<div className="space-x-6 text-sm">
					<a href="#about">About</a>
					<a href="#projects">Projects</a>
					<a href="#contact">Contact</a>
				</div>
			</div>
		</nav>
	);
}
