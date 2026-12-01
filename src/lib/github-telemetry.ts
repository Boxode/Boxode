export interface GitHubTelemetry {
  totalStars: number | null;
  totalForks: number | null;
  publicReposCount: number;
  latestPushIso: string | null;
  synced: boolean;
}

const TRACKED_REPOS = [
  "FabianHermar/DuneUI",
  "FabianHermar/neoicons",
  "FabianHermar/clearcut-studio",
];

interface GitHubRepoResponse {
  stargazers_count?: number;
  forks_count?: number;
  pushed_at?: string;
}

/**
 * Fetches live public GitHub repository metrics on the server with 1-hour ISR caching.
 * Never fabricates numbers: if GitHub API is rate-limited or unreachable, returns `synced: false`
 * so the UI renders a transparent fallback state.
 */
export async function getLiveGitHubTelemetry(): Promise<GitHubTelemetry> {
  try {
    const headers: HeadersInit = {
      Accept: "application/vnd.github+json",
      "User-Agent": "boxode.org-telemetry",
    };
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const results = await Promise.all(
      TRACKED_REPOS.map(async (repo) => {
        const res = await fetch(`https://api.github.com/repos/${repo}`, {
          headers,
          next: { revalidate: 3600 },
          signal: AbortSignal.timeout(3000),
        });
        if (!res.ok) return null;
        return (await res.json()) as GitHubRepoResponse;
      })
    );

    const valid = results.filter((r): r is GitHubRepoResponse => r !== null);
    if (valid.length === 0) {
      return {
        totalStars: null,
        totalForks: null,
        publicReposCount: TRACKED_REPOS.length,
        latestPushIso: null,
        synced: false,
      };
    }

    const totalStars = valid.reduce((acc, r) => acc + (r.stargazers_count ?? 0), 0);
    const totalForks = valid.reduce((acc, r) => acc + (r.forks_count ?? 0), 0);
    const latestPushIso =
      valid
        .map((r) => r.pushed_at)
        .filter((d): d is string => Boolean(d))
        .sort()
        .at(-1) ?? null;

    return {
      totalStars,
      totalForks,
      publicReposCount: valid.length,
      latestPushIso,
      synced: true,
    };
  } catch {
    return {
      totalStars: null,
      totalForks: null,
      publicReposCount: TRACKED_REPOS.length,
      latestPushIso: null,
      synced: false,
    };
  }
}
