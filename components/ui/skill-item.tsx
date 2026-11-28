'use client';

import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

import type { Skill } from '@/lib/constants';

/**
 * One skill row. With a `level` it renders the original animated progress bar;
 * without one it renders a neutral row, so no proficiency is implied.
 */
export function SkillItem({ skill, index }: { skill: Skill; index: number }) {
	if (typeof skill.level === 'number') {
		return (
			<div>
				<div className="flex justify-between mb-1">
					<span>{skill.name}</span>
					<span className="text-muted-foreground">{skill.level}/10</span>
				</div>
				<div className="skill-bar">
					<motion.div
						className="skill-progress"
						initial={{ width: 0 }}
						whileInView={{ width: `${skill.level * 10}%` }}
						viewport={{ once: true }}
						transition={{ duration: 1, delay: index * 0.1 }}
					/>
				</div>
			</div>
		);
	}

	return (
		<motion.div
			className="flex items-center gap-2 rounded-md border border-border/60 bg-background/40 px-3 py-2"
			initial={{ opacity: 0, x: -16 }}
			whileInView={{ opacity: 1, x: 0 }}
			viewport={{ once: true }}
			transition={{ duration: 0.5, delay: index * 0.1 }}
		>
			<CheckCircle2 className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
			<span>{skill.name}</span>
		</motion.div>
	);
}
