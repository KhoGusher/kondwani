import Image from "next/image";

export default function Hero() {
	return (
		<section className="flex items-center gap-6">
			<Image
				src="/kondwani.jpeg"
				width={200}
				height={200}
				alt="Kondwani"
				className="rounded-full"
			/>

			<div>
				<h1 className="text-4xl font-bold">Kondwani Nantchito</h1>

				<p className="text-lg text-gray-600 dark:text-gray-400">
					Electronics & Computer Engineer • AI Software Engineer • Full-Stack
					Developer
				</p>
			</div>
		</section>
	);
}
