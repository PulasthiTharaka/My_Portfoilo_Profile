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
    language: 'TypeScript',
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
    id: 'private-signaltrail',
    name: 'SIGNAL_TRAIL-Telemetry-And-Cleaning-Application',
    owner: 'PulasthiTharaka',
    description: 'Offline-first Flutter app that logs GNSS, signal, battery and motion data, with exports and a comparison dashboard.',
    language: 'Dart',
    visibility: 'private',
  },
  {
    id: 'private-flora-bloom',
    name: 'Flora_Bloom_And_Craft_Store',
    owner: 'PulasthiTharaka',
    description: 'Storefront and admin portal for a family plant and handmade craft business, with WhatsApp ordering.',
    language: 'JavaScript',
    visibility: 'private',
  },
  {
    id: 'private-arana',
    name: 'Arana_Products',
    owner: 'PulasthiTharaka',
    description: 'Bilingual storefront and admin portal for a Ceylon spice business, with WhatsApp and Messenger ordering.',
    language: 'JavaScript',
    visibility: 'private',
  },
  {
    id: 'private-deafconnect',
    name: 'DeafConnect-Sinhala-Sign-Language-App',
    owner: 'PulasthiTharaka',
    description: 'Final-year research project: Android app helping deaf children communicate through Sinhala sign language, emotion detection and sound recognition.',
    language: 'Java',
    visibility: 'private',
  },
  {
    id: 'private-paint-shop',
    name: 'Paint_Shop_PHP',
    owner: 'PulasthiTharaka',
    description: 'Paint shop system for stock, purchases, billing, quotations and expenses, with admin and cashier roles.',
    language: 'PHP',
    visibility: 'private',
  },
  {
    id: 'private-construction-security',
    name: 'Construction_Vulnerability_Check',
    owner: 'PulasthiTharaka',
    description: 'PHP and MySQL construction company site used to practise security fixes, including Google OAuth sign-in.',
    language: 'PHP',
    visibility: 'private',
  },
  {
    id: 'private-road',
    name: 'Road_Management_System',
    owner: 'PulasthiTharaka',
    description: 'Two-page static website for a road construction company, built with HTML, CSS and JavaScript.',
    language: 'HTML',
    visibility: 'private',
  },
];
