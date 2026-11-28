export const siteConfig = {
	name: 'Aditi Shinde',
	title: 'Computer Engineering Student | Frontend Developer',
	description:
		'Portfolio of Aditi Shinde, a Computer Engineering student interested in frontend development, web technologies, and Artificial Intelligence.',
	resume: '/Aditi_Shinde_Resume.pdf',
	contact: {
		email: 'shindeaditi23092006@gmail.com',
		phone: '9175316940',
	},
	mainNav: [
		{
			title: 'Home',
			href: '/',
		},
		{
			title: 'About',
			href: '/about',
		},
		{
			title: 'Education',
			href: '/education',
		},
		{
			title: 'Skills',
			href: '/skills',
		},
		{
			title: 'Experience',
			href: '/experience',
		},
		{
			title: 'Projects',
			href: '/projects',
		},
		{
			title: 'Certificates',
			href: '/certificates',
		},
		{
			title: 'Blog',
			href: '/blog',
		},
		{
			title: 'Contact',
			href: '/contact',
		},
	],
	links: {
		github: 'https://github.com/Shindeaditi23',
		linkedin: 'https://www.linkedin.com/in/aditi-shinde-20b639342',
		email: 'mailto:shindeaditi23092006@gmail.com',
		phone: 'tel:9175316940',
	},
};

export type Experience = {
	title: string;
	company: string;
	location?: string;
	startDate?: string;
	endDate?: string;
	description: string[];
	technologies: string[];
};

// Presented as a fresher: no internships or work experience are claimed.
// Add real roles here later; location/dates are optional and only shown when set.
export const experiences: Experience[] = [
	{
		title: 'Fresher',
		company: 'Computer Engineering Student',
		description: [
			'Building hands-on experience through academic and personal projects',
			'Learning modern frontend development with a focus on responsive, user-friendly interfaces',
			'Exploring how Artificial Intelligence can improve web experiences',
		],
		technologies: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Tailwind CSS', 'Git'],
	},
];

export type Project = {
	title: string;
	description: string;
	image?: string; // optional: a themed placeholder is shown when no image is set
	tags: string[];
	link?: string;
	repo?: string;
};

// Details come from the resume. Add `image`, `link` (live demo) and `repo` URLs as they become available.
export const projects: Project[] = [
	{
		title: 'Agricultural Management System (Web)',
		description:
			'Full-stack web application where farmers and administrators manage agricultural records through a role-based access system, with CRUD operations over a MySQL database.',
		tags: ['Java', 'JSP', 'Servlets', 'MySQL', 'JDBC', 'Apache Tomcat'],
	},
	{
		title: 'Agricultural Management System (Desktop)',
		description:
			'Java Swing desktop application built with the DAO design pattern to separate business logic from database access, with a complete CRUD-based interface.',
		tags: ['Java Swing', 'MySQL', 'DAO Pattern'],
		repo: 'https://github.com/Shindeaditi23/Agriculture-management-system',
	},
	{
		title: 'TechFest 2026 — College Event Website',
		description:
			'Responsive event website for a college technical festival using the Bootstrap grid, with sections for event listings, schedules and registration info.',
		tags: ['HTML', 'CSS', 'Bootstrap'],
	},
	{
		title: 'Online Auction Platform — Database Design',
		description:
			'Academic project: a normalized Entity-Relationship model covering User, Item, Auction, Bid, Winner, Payment and Delivery, with relationships and constraints for bid tracking.',
		tags: ['ER Modeling', 'DBMS'],
	},
];

export type Education = {
	degree: string;
	field: string;
	institution: string;
	location?: string;
	startDate?: string;
	endDate: string;
	gpa?: string;
	achievements: string[];
};

export const education: Education[] = [
	{
		degree: 'Bachelor of Engineering (B.E.)',
		field: 'Computer Engineering',
		institution: "SNJB's Late Sau. K. B. Jain College of Engineering",
		location: 'Chandwad',
		endDate: 'Expected 2028',
		gpa: '8.50',
		achievements: [
			'Data Structures & Algorithms',
			'Database Management Systems',
			'Object-Oriented Programming',
			'Operating Systems',
			'Computer Networks',
			'Big Data Systems',
			'Cyber Security',
		],
	},
];

export type Certificate = {
	title: string;
	issuer: string;
	date: string;
	id?: string;
	url?: string;
	pdf?: string;
};

// PLACEHOLDERS: replace with real certificates (or delete entries) once available.
export const certificates: Certificate[] = [
	{ title: 'Certificate Title', issuer: 'Issuing Organization', date: 'Month Year' },
	{ title: 'Certificate Title', issuer: 'Issuing Organization', date: 'Month Year' },
	{ title: 'Certificate Title', issuer: 'Issuing Organization', date: 'Month Year' },
];

export type SkillCategory =
	| 'frontend'
	| 'css'
	| 'programming'
	| 'versionControl'
	| 'additional';

export type Skill = {
	name: string;
	level?: number; // optional 1-10; omit to show a neutral skill card without a progress bar
	category: SkillCategory;
};

export const skills: Skill[] = [
	// Frontend Development
	{ name: 'HTML5', category: 'frontend' },
	{ name: 'CSS3', category: 'frontend' },
	{ name: 'JavaScript', category: 'frontend' },
	{ name: 'React.js', category: 'frontend' },

	// CSS Frameworks
	{ name: 'Bootstrap', category: 'css' },
	{ name: 'Tailwind CSS', category: 'css' },

	// Programming Language
	{ name: 'Python', category: 'programming' },

	// Version Control
	{ name: 'Git', category: 'versionControl' },
	{ name: 'GitHub', category: 'versionControl' },

	// Additional Knowledge
	{ name: 'Artificial Intelligence (AI)', category: 'additional' },
];

export type BlogPost = {
	title: string;
	excerpt: string;
	date: string;
	author: string;
	image: string;
	slug: string;
};

// PLACEHOLDERS: replace with real posts when you write them.
export const blogPosts: BlogPost[] = [
	{
		title: 'Blog Post Title',
		excerpt: 'A short summary of your first blog post will appear here.',
		date: 'Coming soon',
		author: 'Aditi Shinde',
		image: 'https://images.pexels.com/photos/2800832/pexels-photo-2800832.jpeg',
		slug: 'post-1',
	},
	{
		title: 'Blog Post Title',
		excerpt: 'A short summary of your second blog post will appear here.',
		date: 'Coming soon',
		author: 'Aditi Shinde',
		image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg',
		slug: 'post-2',
	},
	{
		title: 'Blog Post Title',
		excerpt: 'A short summary of your third blog post will appear here.',
		date: 'Coming soon',
		author: 'Aditi Shinde',
		image: 'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg',
		slug: 'post-3',
	},
];
