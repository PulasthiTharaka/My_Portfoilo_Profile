// Repositories that the public GitHub API for PulasthiTharaka does NOT return,
// shown next to the live list in the GitHub section.
//
//   visibility: 'org'     → public, but owned by a team-mate or an organization. Linked.
//   visibility: 'private' → not publicly visible. Shown as a card WITHOUT a link,
//                            so visitors never hit a 404 or see private code.
//
// To add more private / organization work, append entries here. Keep descriptions
// short and safe for a public page (no internal names, hosts or secrets).
export const extraRepos = [
  {
    id: 'org-af-research-tool',
    name: 'AF_SE3040_GroupProject',
    owner: 'ApplicationFrameworks',
    description: 'Original team repository of my Research Project Management Tool (MERN), a university group project.',
    html_url: 'https://github.com/ApplicationFrameworks/AF_SE3040_GroupProject',
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    pushed_at: '2022-06-10T05:41:06Z',
    visibility: 'org',
  },
  {
    id: 'org-moto-service-app',
    name: 'Moto_Service_App',
    owner: 'IshanNadeera',
    description: 'Original team repository of my Moto Service App (Android, Java, Firebase).',
    html_url: 'https://github.com/IshanNadeera/Moto_Service_App',
    language: 'Java',
    stargazers_count: 1,
    forks_count: 0,
    pushed_at: '2022-03-27T05:40:16Z',
    visibility: 'org',
  },
  {
    // Not public on GitHub yet. Once it is, the live entry replaces this one automatically.
    id: 'private-db-dump',
    name: 'DB-Dump-Monitoring-System',
    owner: 'PulasthiTharaka',
    description: 'Dashboard that monitors nightly database backups, for operational reliability and backup verification.',
    language: null,
    visibility: 'private',
  },
  {
    id: 'private-gurukula',
    name: 'Gurukula Tutoring Management System',
    owner: 'SLIIT-FacultyOfComputing',
    description: 'Tutoring management system — React frontend, Laravel backend, MySQL. SLIIT ITP project.',
    language: 'PHP',
    visibility: 'private',
  },
  {
    id: 'private-property',
    name: 'Property Management System',
    owner: 'PulasthiTharaka',
    description: 'Client-server property management system — Java, JSP, Servlets and MySQL.',
    language: 'Java',
    visibility: 'private',
  },
];
