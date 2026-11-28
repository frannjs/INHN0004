import { COURSE_CONFIG } from '../data/course';

export const GITHUB_REPO_SLUG = COURSE_CONFIG.githubRepo;
export const GITHUB_REPO_URL = GITHUB_REPO_SLUG ? `https://github.com/${GITHUB_REPO_SLUG}` : null;
export const GITHUB_REPO_API_URL = GITHUB_REPO_SLUG ? `https://api.github.com/repos/${GITHUB_REPO_SLUG}` : null;

const CACHE_TTL_MS = 5 * 60 * 1000;

interface StarCacheEntry {
  count: number;
  fetchedAt: number;
}

export function getGitHubStarCacheKey(
  repoSlug: string | null = COURSE_CONFIG.githubRepo,
  storagePrefix: string = COURSE_CONFIG.storagePrefix,
): string | null {
  const cleanSlug = repoSlug?.trim();
  if (!cleanSlug) return null;
  return `${storagePrefix}:github-stars:${cleanSlug}`;
}

export function formatGitHubStarCount(count: number): string {
  if (count < 1000) return String(count);
  if (count >= 10_000) return `${Math.round(count / 1000)}k`;
  return `${(count / 1000).toFixed(1).replace(/\.0$/, '')}k`;
}

export function readCachedGitHubStarCount(
  repoSlug: string | null = COURSE_CONFIG.githubRepo,
  storagePrefix: string = COURSE_CONFIG.storagePrefix,
): { count: number; fresh: boolean } | null {
  const cacheKey = getGitHubStarCacheKey(repoSlug, storagePrefix);
  if (!cacheKey) return null;
  try {
    const raw = window.localStorage.getItem(cacheKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StarCacheEntry>;
    if (typeof parsed.count !== 'number' || !Number.isFinite(parsed.count) || parsed.count < 0) return null;
    const fresh = typeof parsed.fetchedAt === 'number' && Date.now() - parsed.fetchedAt < CACHE_TTL_MS;
    return { count: Math.floor(parsed.count), fresh };
  } catch {
    return null;
  }
}

export async function fetchGitHubStarCount(
  signal?: AbortSignal,
  repoSlug: string | null = COURSE_CONFIG.githubRepo,
  storagePrefix: string = COURSE_CONFIG.storagePrefix,
): Promise<number | null> {
  const cleanSlug = repoSlug?.trim();
  const cacheKey = getGitHubStarCacheKey(cleanSlug ?? null, storagePrefix);
  if (!cleanSlug || !cacheKey) return null;
  const cached = readCachedGitHubStarCount(cleanSlug, storagePrefix);
  if (cached?.fresh) return cached.count;
  try {
    const response = await fetch(`https://api.github.com/repos/${cleanSlug}`, {
      headers: { Accept: 'application/vnd.github+json' },
      signal,
    });
    if (!response.ok) return cached?.count ?? null;
    const data = await response.json() as { stargazers_count?: unknown };
    if (typeof data.stargazers_count !== 'number' || !Number.isFinite(data.stargazers_count) || data.stargazers_count < 0) {
      return cached?.count ?? null;
    }
    const count = Math.floor(data.stargazers_count);
    try {
      const entry: StarCacheEntry = { count, fetchedAt: Date.now() };
      window.localStorage.setItem(cacheKey, JSON.stringify(entry));
    } catch { /* Storage quota or private mode should not block rendering. */ }
    return count;
  } catch {
    return cached?.count ?? null;
  }
}
