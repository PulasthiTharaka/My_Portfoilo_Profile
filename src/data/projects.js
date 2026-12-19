import propertyImg from '../assets/projects/property.jpg';
import tutoringImg from '../assets/projects/tutoring.jpg';

// Filter chips shown above the project grid. `all` is added automatically.
export const projectCategories = [
  { id: 'enterprise', label: 'Enterprise' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'web', label: 'Web' },
  { id: 'research', label: 'Research / ML' },
];

// Projects from the CV. Projects without an image get a styled cover
// built from `cover` (an icon name and a short label).
export const projects = [
  {
    id: 'cbl-focus',
    title: 'CBL Focus – Sales Automation',
    subtitle: 'Sri Lanka · India · Ghana',
    featured: true,
    categories: ['enterprise', 'mobile', 'web'],
    cover: { icon: 'chart', label: 'Sales automation' },
    summary:
      'For a large-scale sales automation project, managed database architecture and backend implementation, optimising the entire sales process from production to customer delivery.',
    points: [
      'Managed 10 mobile apps and 6 web platforms, plus integrated 3rd-party apps.',
      'Designed and implemented backend systems for Focus Main App, Target Automation, Intensive Automation, Asset Management, and more.',
      'Created and managed databases with advanced SQL functions, stored procedures, triggers, and optimised schema designs.',
    ],
    stats: [
      { value: '10', label: 'Mobile apps' },
      { value: '6', label: 'Web platforms' },
      { value: '3', label: 'Countries' },
    ],
    tech: [
      'Node.js', 'NestJS', 'Laravel', 'CodeIgniter', 'ReactJS', 'React Native', 'NextJS',
      'PostgreSQL', 'MSSQL', 'RealmDB', 'Android (Java)', 'TypeScript', 'PHP',
    ],
    links: [],
  },
  {
    id: 'cbl-smart-factory',
    title: 'CBL Smart Factory – Production Automation',
    subtitle: 'Factory digitisation',
    featured: true,
    categories: ['enterprise', 'mobile', 'web'],
    cover: { icon: 'factory', label: 'Smart factory' },
    summary:
      'Contributed to developing a smart factory solution that managed processes and production operations.',
    points: [
      'Built and maintained 3 mobile applications and 3 web systems to digitise and optimise factory processes.',
      'Designed and managed databases with SQL functions, stored procedures, triggers, and optimised ER models.',
    ],
    stats: [
      { value: '3', label: 'Mobile apps' },
      { value: '3', label: 'Web systems' },
    ],
    tech: ['CodeIgniter', 'Laravel', 'JavaScript', 'PHP', 'Android (Java)', 'PostgreSQL', 'RealmDB'],
    links: [],
  },
  {
    id: 'sinhala-sign-language',
    title: 'Sinhala Voice to Sinhala Sign Language',
    subtitle: 'Research project · Mobile application',
    featured: false,
    categories: ['research', 'mobile'],
    cover: { icon: 'wave', label: 'Voice → Sign' },
    summary:
      'Research project: a mobile application that converts spoken Sinhala into Sinhala Sign Language.',
    points: [],
    stats: [],
    tech: ['Machine Learning', 'Deep Learning', 'Python', 'Android Studio'],
    links: [],
  },
  {
    id: 'gurukula-tutoring',
    title: 'Tutoring Management System – “Gurukula”',
    subtitle: 'Web application',
    featured: false,
    categories: ['web'],
    image: tutoringImg,
    imageAlt: 'Screenshot of the Gurukula tutoring management system',
    summary: 'Tutoring management system with a React (JavaScript) frontend, a Laravel (PHP) backend and MySQL.',
    points: [],
    stats: [],
    tech: ['React', 'JavaScript', 'Laravel', 'PHP', 'MySQL'],
    links: [],
  },
  {
    id: 'property-management',
    title: 'Property Management System',
    subtitle: 'Client-server web application',
    featured: false,
    categories: ['web'],
    image: propertyImg,
    imageAlt: 'Screenshot of the property management system',
    summary: 'Property management system built with Java, JSP and Servlets on MySQL, using a client-server architecture.',
    points: [],
    stats: [],
    tech: ['Java', 'JSP', 'Servlets', 'MySQL'],
    links: [],
  },
];
