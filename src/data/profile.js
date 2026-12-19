// Single source of truth for personal details and links.
// Content taken from the CV (Pulasthi Gunasekara.pdf).

export const profile = {
  name: 'Pulasthi Gunasekara',
  firstName: 'Pulasthi',
  title: 'Senior Software Engineer',
  company: 'Ceylon Biscuits Limited (CBL Group)',
  location: '“Sammani”, Walakanda, Puhulwella, Matara, Sri Lanka',
  shortLocation: 'Matara, Sri Lanka',
  phone: '+94 76 748 2212',
  phoneHref: 'tel:+94767482212',
  email: 'pulasthith99@gmail.com',
  cvUrl: '/cv/Pulasthi-Gunasekara-CV.pdf',
  cvFileName: 'Pulasthi-Gunasekara-CV.pdf',
  roles: [
    'Senior Software Engineer',
    'Backend & API Engineer',
    'Database Architect',
    'Full-Stack Developer',
    'Mobile App Developer',
  ],
  tagline:
    'I build and maintain enterprise applications, APIs and SQL databases that keep high-volume sales and production operations running.',
  about:
    'Senior Software Engineer with strong software development, project management, and team leadership experience including guiding interns and coordinating project tasks and releases. Proven track record building and maintaining enterprise applications and databases while handling UAT, troubleshooting, issue escalation, and operational reliability. Adaptable and ready to bring strong engineering, coordination, and governance-aligned support skills into a banking IT application environment.',
  aiWorkflow:
    'I actively collaborate with modern AI coding assistants and productivity tools within my engineering workflow, accelerating architecture, debugging, documentation, and delivery while maintaining high code quality.',
  whatsappHref: 'https://wa.me/94767482212',
  // Facts shown as small stat cards in the About section (all from the CV).
  highlights: [
    { value: '4+', label: 'Years at CBL Group', detail: 'Intern → Senior Software Engineer' },
    { value: '10+', label: 'Mobile apps managed', detail: 'CBL Focus sales automation' },
    { value: '6+', label: 'Web platforms managed', detail: 'Across Sri Lanka, India & Ghana' },
    { value: '3', label: 'Degrees & qualifications', detail: 'SLIIT · USJ · Rahula College' },
  ],
  githubUser: 'PulasthiTharaka',
};

export const socials = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/PulasthiTharaka', icon: 'github' },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/pulasthi-tharaka-2a44581a7',
    icon: 'linkedin',
  },
  { id: 'medium', label: 'Medium blog', href: 'https://medium.com/@pulasthith99', icon: 'medium' },
  { id: 'whatsapp', label: 'WhatsApp', href: 'https://wa.me/94767482212', icon: 'whatsapp' },
];
