// Repositories that the public GitHub API for PulasthiTharaka does NOT return,
// shown next to the live list in the GitHub section.
//
//   visibility: 'org'     → public, but owned by a team-mate or an organization. Linked.
//   visibility: 'private' → not publicly visible. Shown as a card WITHOUT a link,
//                            so visitors never hit a 404 or see private code.
//
// To add more private / organization work, append entries here. Keep descriptions
// short and safe for a public page (no internal names, hosts or secrets).
// Projects that already have a card in projects.js don't belong here.
export const extraRepos = [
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

// Public repositories that are never shown in the GitHub section.
export const excludedRepos = [
  'PulasthiTharaka', // profile README, not a project
  'React-Native-Todo-App',
];
