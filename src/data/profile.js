// Single source of truth for personal details and links.
// Content taken from the CV (Pulasthi Gunasekara.pdf).

const location = 'Matara, Sri Lanka';

export const profile = {
  name: 'Pulasthi Gunasekara',
  firstName: 'Pulasthi',
  title: 'Senior Software Engineer',
  company: 'Ceylon Biscuits Limited (CBL Group)',
  location,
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
    'Senior Software Engineer with 4+ years of experience building and maintaining enterprise applications, APIs, and SQL databases for high-volume sales and production operations. Experienced in technical design, release coordination, UAT and production support, and mentoring junior engineers and interns. Leverages modern AI-assisted development workflows to accelerate delivery, code reviews, and troubleshooting while maintaining code quality and security.',
  // Short facts shown under the About text.
  facts: [
    { icon: 'mapPin', text: location },
    { icon: 'briefcase', text: 'CBL Group since June 2022' },
    { icon: 'graduation', text: 'BSc (Hons) IT – SLIIT' },
  ],
  // Facts shown as small stat cards in the About section.
  highlights: [
    { value: '4+', label: 'Years of experience', detail: 'Intern → Senior at CBL Group' },
    { value: '10+', label: 'Mobile apps managed', detail: 'CBL Focus' },
    { value: '6+', label: 'Web platforms managed', detail: 'CBL Focus' },
    { value: '1', label: 'Mobile app & 1 web system', detail: 'CBL Smart Factory' },
  ],
  // Banner above the Contact section.
  freelance: {
    eyebrow: 'Open to freelance work',
    title: 'Available for freelance & custom projects',
    text: 'Beyond my full-time role, I build custom web, backend, and mobile solutions for businesses and individuals — delivered quickly and cost-effectively. From storefronts and admin portals to APIs and Android/Flutter apps, tell me what you need.',
  },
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
];
