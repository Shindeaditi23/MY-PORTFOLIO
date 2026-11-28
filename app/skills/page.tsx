'use client';

import { motion } from 'framer-motion';
import { Code2, Palette, Terminal, GitBranch, Brain } from 'lucide-react';

import { Card, CardContent } from '@/components/ui/card';
import { SkillItem } from '@/components/ui/skill-item';
import { skills } from '@/lib/constants';
import { fadeIn, staggerContainer } from '@/lib/motion';

export default function SkillsPage() {
	const frontendSkills = skills.filter(skill => skill.category === 'frontend');
	const cssSkills = skills.filter(skill => skill.category === 'css');
	const programmingSkills = skills.filter(skill => skill.category === 'programming');
	const versionControlSkills = skills.filter(skill => skill.category === 'versionControl');
	const additionalSkills = skills.filter(skill => skill.category === 'additional');

	const SkillCategory = ({
		title,
		skills,
		icon,
		delay
	}: {
		title: string;
		skills: typeof frontendSkills;
		icon: React.ReactNode;
		delay: number;
	}) => (
		<motion.div variants={fadeIn('up', delay)}>
			<Card className="card-gradient">
				<CardContent className="p-6">
					<div className="flex items-center gap-2 mb-6">
						{icon}
						<h2 className="text-2xl font-semibold">{title}</h2>
					</div>
					<div className="space-y-4">
						{skills.map((skill, index) => (
							<SkillItem key={skill.name} skill={skill} index={index} />
						))}
					</div>
				</CardContent>
			</Card>
		</motion.div>
	);

	return (
		<div className="py-16 md:py-24">
			<div className="container">
				<motion.div
					variants={staggerContainer()}
					initial="hidden"
					animate="show"
				>
					<motion.div variants={fadeIn('down', 0.2)} className="text-center mb-12">
						<h1 className="text-4xl font-bold mb-4">Skills & Expertise</h1>
						<p className="text-lg text-muted-foreground max-w-2xl mx-auto">
							The technologies and tools I work with, and the areas I am exploring as a
							Computer Engineering student.
						</p>
					</motion.div>

					<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
						<SkillCategory
							title="Frontend Development"
							skills={frontendSkills}
							icon={<Code2 className="h-6 w-6 text-primary" />}
							delay={0.3}
						/>
						<SkillCategory
							title="CSS Frameworks"
							skills={cssSkills}
							icon={<Palette className="h-6 w-6 text-secondary" />}
							delay={0.4}
						/>
						<SkillCategory
							title="Programming Language"
							skills={programmingSkills}
							icon={<Terminal className="h-6 w-6 text-accent" />}
							delay={0.5}
						/>
						<SkillCategory
							title="Version Control"
							skills={versionControlSkills}
							icon={<GitBranch className="h-6 w-6 text-primary" />}
							delay={0.6}
						/>
						<SkillCategory
							title="Additional Knowledge"
							skills={additionalSkills}
							icon={<Brain className="h-6 w-6 text-secondary" />}
							delay={0.7}
						/>
					</div>
				</motion.div>
			</div>
		</div>
	);
}