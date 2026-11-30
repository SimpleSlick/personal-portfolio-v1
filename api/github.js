export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  // Cache 1 hour on Vercel so we don't spam GitHub API
  res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=3600");

  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    return res.status(500).json({ error: "GITHUB_TOKEN missing in Vercel" });
  }

  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.【entity-github¦canonical_name=GitHub】.v3+json",
  };

  try {
    // 1. USER
    const userRes = await fetch("https://api.github.com/user", { headers });
    const user = await userRes.json();

    // 2. ALL REPOS - public + private
    let repos = [];
    let page = 1;
    while (page <= 5) {
      const r = await fetch(
        `https://api.github.com/user/repos?per_page=100&page=${page}&sort=updated`,
        { headers }
      );
      const data = await r.json();
      if (!data.length) break;
      repos.push(...data);
      page++;
    }

    let totalLanguages = {};
    let allRepos = [];
    let popularRepos = [];

    for (const repo of repos) {
      const langRes = await fetch(repo.languages_url, { headers });
      const langs = await langRes.json();

      for (const [lang, bytes] of Object.entries(langs)) {
        totalLanguages[lang] = (totalLanguages[lang] || 0) + bytes;
      }

      allRepos.push({
        name: repo.name,
        description: repo.description,
        private: repo.private,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        url: repo.html_url,
        language: repo.language,
        updated: repo.updated_at,
        created: repo.created_at,
      });

      if (!repo.private) {
        popularRepos.push({
          name: repo.name,
          description: repo.description,
          stars: repo.stargazers_count,
          url: repo.html_url,
          language: repo.language,
          updated: repo.updated_at,
        });
      }
    }

    popularRepos.sort((a, b) => b.stars - a.stars);
    allRepos.sort((a, b) => new Date(b.updated) - new Date(a.updated));

    // 3. COMMITS - n and n-1 years
    const now = new Date();
    const currentYear = now.getFullYear(); // n = 2026 now, 2027 in Jan auto
    const prevYear = currentYear - 1; // n-1 = 2025 now, 2026 in Jan auto
    const todayStr = now.toISOString().slice(0, 10); // "2026-11-30"

    const query = `
      query($login: String!, $fromCurrent: DateTime!, $toCurrent: DateTime!, $fromPrev: DateTime!, $toPrev: DateTime!) {
        user(login: $login) {
          currentYearCollection: contributionsCollection(from: $fromCurrent, to: $toCurrent) {
            totalCommitContributions
            contributionCalendar {
              totalContributions
              weeks {
                contributionDays {
                  date
                  contributionCount
                  color
                }
              }
            }
          }
          prevYearCollection: contributionsCollection(from: $fromPrev, to: $toPrev) {
            totalCommitContributions
            contributionCalendar {
              totalContributions
              weeks {
                contributionDays {
                  date
                  contributionCount
                  color
                }
              }
            }
          }
        }
      }`;

    const gqlRes = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query,
        variables: {
          login: user.login,
          fromCurrent: `${currentYear}-01-01T00:00:00Z`,
          toCurrent: `${currentYear}-12-31T23:59:59Z`,
          fromPrev: `${prevYear}-01-01T00:00:00Z`,
          toPrev: `${prevYear}-12-31T23:59:59Z`,
        },
      }),
    });

    const gqlData = await gqlRes.json();
    if (gqlData.errors) throw new Error(JSON.stringify(gqlData.errors));

    const currentData = gqlData.data.user.currentYearCollection;
    const prevData = gqlData.data.user.prevYearCollection;

    // Filter out future dates - GitHub pads Dec with 0s
    const makeDaily = (col) => {
      let daily = [];
      col.contributionCalendar.weeks.forEach((week) => {
        week.contributionDays.forEach((day) => {
          if (day.date <= todayStr) {
            daily.push({ date: day.date, commits: day.contributionCount });
          }
        });
      });
      return daily;
    };

    return res.status(200).json({
      user: {
        login: user.login,
        name: user.name,
        avatar: user.avatar_url,
        public_repos: user.public_repos,
        total_private_repos: user.total_private_repos,
        followers: user.followers,
        following: user.following,
      },
      allRepos, // every repo, public + private
      popularRepos: popularRepos.slice(0, 6), // top 6 for left side
      languages: totalLanguages, // for donut
      gitStatus: {
        totalRepos: repos.length,
        publicRepos: repos.filter((r) => !r.private).length,
        privateRepos: repos.filter((r) => r.private).length,
      },
      lastUpdated: new Date().toISOString(),
      commitGraph: {
        currentYear: {
          year: currentYear,
          total: currentData.contributionCalendar.totalContributions,
          totalCommits: currentData.totalCommitContributions,
          daily: makeDaily(currentData),
        },
        previousYear: {
          year: prevYear,
          total: prevData.contributionCalendar.totalContributions,
          totalCommits: prevData.totalCommitContributions,
          daily: makeDaily(prevData),
        },
      },
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: "Failed to fetch github data" });
  }
}