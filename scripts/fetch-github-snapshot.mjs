// Saves a snapshot of the public GitHub repositories to src/data/githubSnapshot.json.
// The site shows this snapshot whenever the live GitHub API can't be reached
// (offline, or rate-limited). Re-run it now and then:  npm run snapshot
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { excludedRepos } from '../src/data/extraRepos.js';

const USER = 'PulasthiTharaka';
const url = `https://api.github.com/users/${USER}/repos?sort=updated&per_page=100`;
const out = path.resolve(import.meta.dirname, '../src/data/githubSnapshot.json');

const res = await fetch(url, {
  headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-snapshot-script' },
});
if (!res.ok) {
  console.error(`GitHub API returned ${res.status} ${res.statusText}`);
  process.exit(1);
}

const repos = (await res.json())
  .filter((r) => (!r.fork || r.description) && !excludedRepos.includes(r.name))
  .map((r) => ({
    id: r.id,
    name: r.name,
    full_name: r.full_name,
    description: r.description,
    html_url: r.html_url,
    homepage: r.homepage,
    language: r.language,
    stargazers_count: r.stargazers_count,
    forks_count: r.forks_count,
    updated_at: r.updated_at,
    pushed_at: r.pushed_at,
    fork: r.fork,
    archived: r.archived,
    topics: r.topics ?? [],
  }));

await writeFile(out, JSON.stringify({ fetchedAt: new Date().toISOString(), repos }, null, 2) + '\n');
console.log(`Saved ${repos.length} repositories to ${path.relative(process.cwd(), out)}`);
