import Image from 'next/image';
import { Code2 } from 'lucide-react';

type ProjectCoverProps = {
	image?: string;
	title: string;
};

/**
 * Same 48-unit-high cover area used by the project cards. Shows the project image when one
 * is provided, otherwise a theme-coloured placeholder so cards keep the original layout.
 */
export function ProjectCover({ image, title }: ProjectCoverProps) {
	return (
		<div className="relative h-48 w-full">
			{image ? (
				<Image
					src={image}
					alt={title}
					fill
					className="object-cover rounded-t-lg"
					sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
				/>
			) : (
				<div className="absolute inset-0 flex items-center justify-center rounded-t-lg bg-gradient-to-br from-primary/30 via-secondary/20 to-accent/30">
					<Code2 className="h-12 w-12 text-primary/80" aria-hidden="true" />
				</div>
			)}
		</div>
	);
}
