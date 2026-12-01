/** Portfolio projects — content unchanged from original Projects.astro; used for Stitch-style layout. */
export type ProjectLink =
	| { type: 'github'; label: string; href: string }
	| { type: 'note'; label: string };

export type Project = {
	id: string;
	title: string;
	description: string;
	highlights: { heading: string; bullets: string[] };
	tech: string[];
	links: ProjectLink[];
	/** Sidebar “Core domains” filter */
	domain: string;
};

export const projects: Project[] = [
	{
		id: 'ecommerce',
		domain: 'Backend systems',
		title: 'E-commerce Backend System',
		description:
			"Built a full-featured REST API for an e-commerce platform with inventory management, order processing, and payment integration. This project taught me the importance of transaction management and handling concurrent operations in a production environment.",
		highlights: {
			heading: 'Key Learnings:',
			bullets: [
				'Implemented optimistic locking to handle concurrent inventory updates',
				'Designed RESTful APIs following best practices for scalability',
				'Learned the importance of proper transaction boundaries in distributed systems',
			],
		},
		tech: ['Spring Boot', 'Java', 'JPA', 'MySQL', 'REST API'],
		links: [{ type: 'github', label: 'View on GitHub', href: 'https://github.com/Ankit-Kosankar/ecommerce' }],
	},
	{
		id: 'chat',
		domain: 'Real-time & apps',
		title: 'Real-time Chat Application',
		description:
			'Developed a real-time messaging application with WebSocket connections, user authentication, and message persistence. This project was a deep dive into real-time communication patterns and managing stateful connections at scale.',
		highlights: {
			heading: 'Key Challenges:',
			bullets: [
				'Managing WebSocket connections and handling disconnections gracefully',
				'Implementing JWT-based authentication for stateless API design',
				'Designing a message persistence layer that balances performance and reliability',
			],
		},
		tech: ['React', 'WebSocket', 'Spring Boot', 'PostgreSQL', 'JWT'],
		links: [{ type: 'github', label: 'View on GitHub', href: 'https://github.com/Ankit-Kosankar/chat-app' }],
	},
	{
		id: 'microservices',
		domain: 'Enterprise systems',
		title: 'Microservices Architecture (Work Project)',
		description:
			'Designed and implemented scalable microservices architectures for financial services platforms. Worked on high-frequency data processing systems where performance, consistency, and reliability are critical. This experience shaped my understanding of distributed systems and event-driven architecture.',
		highlights: {
			heading: 'What I Learned:',
			bullets: [
				'Service decomposition strategies and when to split vs. keep services together',
				'Event-driven communication patterns and handling eventual consistency',
				'Performance optimization techniques for high-throughput systems',
				'The importance of observability and monitoring in distributed systems',
			],
		},
		tech: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker', 'Microservices'],
		links: [{ type: 'note', label: 'Proprietary — details available upon request' }],
	},
];

export function uniqueDomains(list: Project[]): string[] {
	return [...new Set(list.map((p) => p.domain))].sort();
}

export function uniqueTechTags(list: Project[]): string[] {
	const s = new Set<string>();
	list.forEach((p) => p.tech.forEach((t) => s.add(t)));
	return [...s].sort((a, b) => a.localeCompare(b));
}
