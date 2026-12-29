// Single source of truth for personal details and links.
// Content taken from the CV (Pulasthi Gunasekara.pdf).

const shortLocation = 'Matara, Sri Lanka';

export const profile = {
  name: 'Pulasthi Gunasekara',
  firstName: 'Pulasthi',
  title: 'Senior Software Engineer',
  company: 'Ceylon Biscuits Limited (CBL Group)',
  location: 'Matara, Sri Lanka',
  shortLocation,
  phone: 'REMOVED',
  phoneHref: 'tel:REMOVED',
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
  aiWorkflow: {
    title: 'Dual-AI engineering workflow',
    text: 'I pair two AI assistants to deliver higher-quality software faster.',
    tools: [
      { name: 'Claude', use: 'repository edits, automated testing, refactoring and deployments' },
      { name: 'Gemini', use: 'architecture planning, SQL debugging, prompt crafting and technical documentation' },
    ],
  },
  // Short facts shown under the About text.
  facts: [
    { icon: 'mapPin', text: shortLocation },
    { icon: 'briefcase', text: 'CBL Group since June 2022' },
    { icon: 'graduation', text: 'BSc (Hons) IT – SLIIT' },
  ],
  whatsappHref: 'https://wa.me/REMOVED',
  // Facts shown as small stat cards in the About section (all from the CV).
  highlights: [
    { value: '4+', label: 'Years experience', detail: 'Intern → Senior at CBL Group' },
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
    href: 'https://www.linkedin.com/in/pulasthi-gunasekara-2a44581a7',
    icon: 'linkedin',
  },
  { id: 'medium', label: 'Medium blog', href: 'https://medium.com/@pulasthith99', icon: 'medium' },
  { id: 'whatsapp', label: 'WhatsApp', href: profile.whatsappHref, icon: 'whatsapp' },
];
