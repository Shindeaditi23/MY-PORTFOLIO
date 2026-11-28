'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { SkillItem } from '@/components/ui/skill-item';
import { SectionHeader } from '@/components/ui/section-header';
import { skills } from '@/lib/constants';
import { staggerContainer, fadeIn } from '@/lib/motion';

export function SkillsPreview() {
	const byCategory = (...categories: string[]) =>
		skills.filter(skill => categories.includes(skill.category));

	const frontendSkills = byCategory('frontend');
	const stylingAndLanguageSkills = byCategory('css', 'programming');
	const toolsAndLearningSkills = byCategory('versionControl', 'additional');

	return (
		<section className="py-16 md:py-24">
			<div className="container px-4">
				<SectionHeader
					title="Technical Skills"
					description="The technologies and tools I use while building projects, and the areas I am learning more about."
				/>

				<motion.div
					variants={staggerContainer()}
					initial="hidden"
					whileInView="show"
					viewport={{ once: true }}
					className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10"
				>
					<motion.div
						variants={fadeIn('up', 0.1)}
						className="space-y-6"
					>
						<Card>
							<CardContent className="p-6">
								<h3 className="text-xl font-bold mb-4">Frontend Development</h3>
								<div className="space-y-4">
									{frontendSkills.map((skill, index) => (
										<SkillItem key={skill.name} skill={skill} index={index} />
									))}
								</div>
							</CardContent>
						</Card>
					</motion.div>

					<motion.div
						variants={fadeIn('up', 0.2)}
						className="space-y-6"
					>
						<Card>
							<CardContent className="p-6">
								<h3 className="text-xl font-bold mb-4">Styling & Language</h3>
								<div className="space-y-4">
									{stylingAndLanguageSkills.map((skill, index) => (
										<SkillItem key={skill.name} skill={skill} index={index} />
									))}
								</div>
							</CardContent>
						</Card>
					</motion.div>

					<motion.div
						variants={fadeIn('up', 0.3)}
						className="space-y-6"
					>
						<Card>
							<CardContent className="p-6">
								<h3 className="text-xl font-bold mb-4">Tools & Learning</h3>
								<div className="space-y-4">
									{toolsAndLearningSkills.map((skill, index) => (
										<SkillItem key={skill.name} skill={skill} index={index} />
									))}
								</div>
							</CardContent>
						</Card>
					</motion.div>
				</motion.div>

				<div className="flex justify-center mt-10">
					<Button asChild>
						<Link href="/skills">
							View All Skills <ArrowRight className="ml-2 h-4 w-4" />
						</Link>
					</Button>
				</div>
			</div>
		</section>
	);
}