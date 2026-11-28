import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { blogPosts } from '@/lib/constants';

export function generateStaticParams() {
	return blogPosts.map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	const post = blogPosts.find((p) => p.slug === slug);

	return (
		<div className="py-16 md:py-24">
			<div className="container max-w-3xl">
				<Card className="card-gradient">
					<CardContent className="p-8 text-center">
						<h1 className="text-3xl font-bold mb-4">{post?.title ?? 'Post not found'}</h1>
						<p className="text-muted-foreground mb-8">
							This post is coming soon. Check back later!
						</p>
						<Button asChild>
							<Link href="/blog">
								<ArrowLeft className="mr-2 h-4 w-4" /> Back to Blog
							</Link>
						</Button>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
