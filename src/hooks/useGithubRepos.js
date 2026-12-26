import { useCallback, useEffect, useState } from 'react';
import snapshot from '../data/githubSnapshot.json';

const CACHE_KEY = 'pg-github-repos-v2';
const CACHE_TTL = 30 * 60 * 1000; // 30 minutes

function readCache() {
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY));
    if (cached && Array.isArray(cached.repos)) return cached;
  } catch {
    // ignore broken cache
  }
  return null;
}

function writeCache(repos) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), repos }));
  } catch {
    // storage full or blocked: not a problem, we just refetch next time
  }
}

const clean = (repos) =>
  repos
    .filter((r) => !r.fork || r.description)
    .map((r) => ({
      id: r.id,
      name: r.name,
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

/**
 * Public repositories for `user`.
 * Order of preference: fresh localStorage cache (< 30 min) → live GitHub API → stale cache → bundled snapshot.
 * `source` tells the UI which one it is showing.
 */
export default function useGithubRepos(user) {
  const [state, setState] = useState(() => {
    const cached = readCache();
    if (cached && Date.now() - cached.savedAt < CACHE_TTL) {
      return { repos: cached.repos, source: 'cache', updatedAt: cached.savedAt, loading: false };
    }
    return { repos: snapshot.repos, source: 'snapshot', updatedAt: Date.parse(snapshot.fetchedAt), loading: true };
  });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const cached = readCache();
    const fresh = cached && Date.now() - cached.savedAt < CACHE_TTL;
    if (fresh && reloadKey === 0) return undefined;

    const controller = new AbortController();
    fetch(`https://api.github.com/users/${user}/repos?sort=updated&per_page=100`, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error(`GitHub API ${res.status}`);
        return res.json();
      })
      .then((data) => {
        const repos = clean(data);
        writeCache(repos);
        setState({ repos, source: 'live', updatedAt: Date.now(), loading: false });
      })
      .catch((error) => {
        if (error.name === 'AbortError') return;
        // Rate-limited or offline: fall back to an older cache, then the snapshot.
        setState(
          cached
            ? { repos: cached.repos, source: 'cache', updatedAt: cached.savedAt, loading: false }
            : {
                repos: snapshot.repos,
                source: 'snapshot',
                updatedAt: Date.parse(snapshot.fetchedAt),
                loading: false,
              },
        );
      });

    return () => controller.abort();
  }, [user, reloadKey]);

  const refresh = useCallback(() => {
    setState((s) => ({ ...s, loading: true }));
    setReloadKey((k) => k + 1);
  }, []);

  return { ...state, refresh };
}
