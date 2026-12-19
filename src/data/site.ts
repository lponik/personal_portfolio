export const site = {
  url: 'https://loganponik.com',
  name: 'Logan Ponik',
  education: 'B.S. in Computer Science from the University of Delaware',
  certifications: ['AWS Certified Solutions Architect – Associate', 'CompTIA Security+'],
  avatarPath: '/assets/lponik-headshot.jpg',
  about: 'I like building and troubleshooting the systems that keep software running. I’m interested in cloud infrastructure, cybersecurity, practical engineering, and applying AI to real problems.',
  email: 'mailto:loganponik@gmail.com',
  navigation: [{ id: 'about', label: 'About' }, { id: 'projects', label: 'Work' }, { id: 'blog', label: 'Blog' }, { id: 'contact', label: 'Contact' }],
  profileLinks: [
    { label: 'Email', href: 'mailto:loganponik@gmail.com' },
    { label: 'GitHub', href: 'https://github.com/lponik' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/logan-ponik/' },
  ],
} as const;
export const experience = {
  company: 'Axe.ai', role: 'Software Development Intern', period: 'June to August 2025',
  highlights: [
    'Shipped features for a production React/Tauri app, restoring real-time notifications and adding an interactive React Flow architecture view.',
    'Contributed to peer code reviews and technical documentation, emphasizing maintainable code and secure development practices.',
  ],
} as const;
export const seo = {
  title: `${site.name} | Software and infrastructure`,
  description: 'Logan Ponik is a University of Delaware Computer Science graduate. His projects cover Linux administration, AWS infrastructure, and AI research tools.',
} as const;
