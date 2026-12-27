// Contribution calendar for the GitHub activity section, fetched once at build time.
// With GITHUB_TOKEN set (a fine-grained token with no extra permissions is enough),
// it asks GitHub's GraphQL API. Without one, it uses a public mirror of the same data.
// If both fail, it returns null and the section is left out of the page.

export type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };
export type Activity = {
  days: Day[];
  total: number;
  longestStreak: number;
  currentStreak: number;
};

const toLevel = (n: number): Day['level'] => (n === 0 ? 0 : n <= 1 ? 1 : n <= 3 ? 2 : n <= 6 ? 3 : 4);

async function fromGraphQL(user: string, token: string): Promise<{ date: string; count: number }[]> {
  const query = `query($login: String!) { user(login: $login) { contributionsCollection {
    contributionCalendar { weeks { contributionDays { date contributionCount } } } } } }`;
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables: { login: user } }),
  });
  if (!res.ok) throw new Error(`GitHub GraphQL ${res.status}`);
  const json = await res.json();
  const weeks = json?.data?.user?.contributionsCollection?.contributionCalendar?.weeks;
  if (!weeks) throw new Error('GitHub GraphQL: no calendar in response');
  return weeks.flatMap((w: any) => w.contributionDays.map((d: any) => ({ date: d.date, count: d.contributionCount })));
}

async function fromMirror(user: string): Promise<{ date: string; count: number }[]> {
  const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`);
  if (!res.ok) throw new Error(`Contributions mirror ${res.status}`);
  const json = await res.json();
  return (json.contributions ?? []).map((d: any) => ({ date: d.date, count: d.count }));
}

let cached: Promise<Activity | null> | undefined;

export function getActivity(user: string): Promise<Activity | null> {
  cached ??= load(user);
  return cached;
}

async function load(user: string): Promise<Activity | null> {
  const token = import.meta.env.GITHUB_TOKEN ?? process.env.GITHUB_TOKEN;
  let raw: { date: string; count: number }[] = [];
  try {
    raw = token ? await fromGraphQL(user, token) : await fromMirror(user);
  } catch (err) {
    console.warn(`[github] ${(err as Error).message}`);
    if (token) {
      try { raw = await fromMirror(user); } catch { /* fall through */ }
    }
  }
  if (raw.length === 0) return null;

  const days: Day[] = raw
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((d) => ({ ...d, level: toLevel(d.count) }));

  let longestStreak = 0, run = 0;
  for (const d of days) { run = d.count > 0 ? run + 1 : 0; longestStreak = Math.max(longestStreak, run); }

  // Today may have no commits yet, so the current streak can end yesterday.
  let i = days.length - 1;
  if (i >= 0 && days[i].count === 0) i--;
  let currentStreak = 0;
  for (; i >= 0 && days[i].count > 0; i--) currentStreak++;

  return { days, total: days.reduce((n, d) => n + d.count, 0), longestStreak, currentStreak };
}
